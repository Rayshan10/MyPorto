"use server";

import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { createPublicClient } from "@/lib/supabase/public";
import {
  contactHtml,
  contactSubject,
  contactText,
} from "@/lib/email/contact-notification";
import { contactSchema } from "@/lib/validations/contact";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_MESSAGES = 3;
const attempts = new Map<string, number[]>();

function isRateLimited(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_MESSAGES) {
    attempts.set(key, recent);
    return true;
  }
  recent.push(now);
  attempts.set(key, recent);
  return false;
}

export async function sendContactMessage(
  _previousState: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message:
        parsed.error.issues[0]?.message ?? "Periksa kembali isian formulir.",
    };
  }

  // Honeypot: bot mengisi field tersembunyi, balas sukses tanpa menyimpan.
  if (parsed.data.website) {
    return { status: "success", message: "Terima kasih, pesan Anda terkirim." };
  }

  const headerList = await headers();
  const forwarded = headerList.get("x-forwarded-for") ?? "unknown";
  const ip = forwarded.split(",")[0]?.trim() || "unknown";
  const ipHash = createHash("sha256")
    .update(`${ip}:${process.env.IP_HASH_SECRET ?? "local-dev"}`)
    .digest("hex");

  if (isRateLimited(ipHash)) {
    return {
      status: "error",
      message: "Terlalu banyak pesan. Coba lagi dalam beberapa menit.",
    };
  }

  const supabase = createPublicClient();

  if (!supabase) {
    return {
      status: "error",
      message:
        "Formulir belum aktif. Silakan hubungi saya lewat email atau LinkedIn.",
    };
  }

  const { error } = await supabase.from("messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject || null,
    message: parsed.data.message,
    ip_hash: ipHash,
  });

  if (error) {
    console.error("Gagal menyimpan pesan kontak:", error.message);
    return {
      status: "error",
      message: "Pesan gagal disimpan. Silakan coba lagi atau kirim email.",
    };
  }

  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (resendKey && to) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    const adminUrl =
      siteUrl && !/localhost|127\.0\.0\.1/.test(siteUrl)
        ? `${siteUrl}/admin/messages`
        : null;

    const data = {
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      message: parsed.data.message,
      receivedAt: new Date(),
      adminUrl,
    };

    try {
      const { Resend } = await import("resend");
      const resend = new Resend(resendKey);
      // `replyTo` membuat tombol "Balas" di inbox langsung menuju email pengirim.
      const { data: sent, error: mailError } = await resend.emails.send({
        from:
          process.env.CONTACT_FROM_EMAIL ??
          "Portofolio <onboarding@resend.dev>",
        to: to
          .split(",")
          .map((address) => address.trim())
          .filter(Boolean),
        replyTo: data.email,
        subject: contactSubject(data),
        text: contactText(data),
        html: contactHtml(data),
      });

      if (mailError) {
        console.error("Email notifikasi gagal dikirim:", mailError.message);
      } else {
        console.info(`Notifikasi kontak terkirim: ${sent?.id ?? "tanpa id"}`);
      }
    } catch (mailError) {
      console.error("Email notifikasi gagal dikirim:", mailError);
    }
  }

  return {
    status: "success",
    message: "Terima kasih! Pesan Anda sudah masuk. Saya biasanya membalas dalam 24 jam.",
  };
}
