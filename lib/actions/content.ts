"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  certificationSchema,
  experienceSchema,
  profileSchema,
  skillSchema,
} from "@/lib/validations/project";
import type { FormState } from "@/lib/actions/types";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");
  return supabase;
}

function splitList(value: string, separator: "comma" | "newline") {
  return value
    .split(separator === "comma" ? "," : /\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

/** Satu metrik per baris dengan format "nilai | label". */
function parseMetrics(value: string) {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [metricValue, ...labelParts] = line.split("|");
      return {
        value: (metricValue ?? "").trim(),
        label: labelParts.join("|").trim(),
      };
    })
    .filter((metric) => metric.value && metric.label);
}

function folderSlug(value: string) {
  const slug = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

  return slug || "pengalaman";
}

function safeFileBase(name: string, fallback: string) {
  const base = name
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 50);

  return base || fallback;
}

function imageExtension(file: File) {
  const fromName = file.name.split(".").pop()?.toLowerCase();
  if (fromName && /^[a-z0-9]+$/.test(fromName)) return fromName;
  if (file.type === "image/png") return "png";
  if (file.type === "image/webp") return "webp";
  return "jpg";
}

function revalidateContent() {
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/experiences");
  revalidatePath("/admin/skills");
  revalidatePath("/admin/certifications");
  revalidatePath("/admin/profile");
}

export async function saveExperience(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();

  const parsed = experienceSchema.safeParse({
    company: formData.get("company"),
    role: formData.get("role"),
    employment_type: formData.get("employment_type"),
    location: formData.get("location"),
    start_date: formData.get("start_date"),
    end_date: formData.get("end_date"),
    description: formData.get("description"),
    detail: formData.get("detail"),
    highlights: formData.get("highlights"),
    tech: formData.get("tech"),
    metrics: formData.get("metrics"),
    sort_order: formData.get("sort_order") ?? 0,
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Periksa kembali isian formulir.",
    };
  }

  const removedPhotos = new Set(
    formData.getAll("remove_photos").map((item) => String(item)),
  );
  const photos = formData
    .getAll("photos_current")
    .map((item) => String(item))
    .filter((url) => url && !removedPhotos.has(url));

  const uploads = formData
    .getAll("photo_files")
    .filter((item): item is File => item instanceof File && item.size > 0);

  for (const file of uploads) {
    if (!file.type.startsWith("image/")) {
      return { error: `Berkas ${file.name} bukan gambar.` };
    }
    if (file.size > 5 * 1024 * 1024) {
      return { error: `Foto ${file.name} lebih dari 5 MB.` };
    }

    const extension = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const objectPath = `experiences/${folderSlug(parsed.data.company)}/${crypto.randomUUID()}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(objectPath, file, { contentType: file.type });

    if (uploadError) {
      return { error: `Upload foto gagal: ${uploadError.message}` };
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(objectPath);
    photos.push(data.publicUrl);
  }

  const payload = {
    company: parsed.data.company,
    role: parsed.data.role,
    employment_type: parsed.data.employment_type || null,
    location: parsed.data.location || null,
    start_date: parsed.data.start_date,
    end_date: parsed.data.end_date || null,
    description: parsed.data.description || null,
    detail: splitList(parsed.data.detail, "newline"),
    highlights: splitList(parsed.data.highlights, "newline"),
    tech: splitList(parsed.data.tech, "comma"),
    photos,
    metrics: parseMetrics(parsed.data.metrics),
    sort_order: parsed.data.sort_order,
  };

  const save = (data: typeof payload) =>
    id
      ? supabase.from("experiences").update(data).eq("id", id)
      : supabase.from("experiences").insert(data);

  let { error } = await save(payload);

  // Kolom photos/metrics/detail belum ada bila migrasi 0003–0004 belum dijalankan.
  if (error?.code === "PGRST204") {
    const withoutNewColumns = { ...payload };
    delete (withoutNewColumns as { photos?: unknown }).photos;
    delete (withoutNewColumns as { metrics?: unknown }).metrics;
    delete (withoutNewColumns as { detail?: unknown }).detail;
    ({ error } = await save(withoutNewColumns));
  }

  if (error) return { error: error.message };

  revalidateContent();
  redirect("/admin/experiences");
}

export async function deleteExperience(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await supabase.from("experiences").delete().eq("id", id);
  revalidateContent();
  redirect("/admin/experiences");
}

export async function saveSkill(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();

  const parsed = skillSchema.safeParse({
    name: formData.get("name"),
    category: formData.get("category"),
    sort_order: formData.get("sort_order") ?? 0,
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Periksa kembali isian formulir.",
    };
  }

  const { error } = id
    ? await supabase.from("skills").update(parsed.data).eq("id", id)
    : await supabase.from("skills").insert(parsed.data);

  if (error) return { error: error.message };

  revalidateContent();
  redirect("/admin/skills");
}

export async function deleteSkill(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await supabase.from("skills").delete().eq("id", id);
  revalidateContent();
  redirect("/admin/skills");
}

export async function saveCertification(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();

  const parsed = certificationSchema.safeParse({
    name: formData.get("name"),
    issuer: formData.get("issuer"),
    issued_at: formData.get("issued_at"),
    credential_url: formData.get("credential_url"),
    description: formData.get("description") ?? "",
    credential_id: formData.get("credential_id") ?? "",
    score: formData.get("score") ?? "",
    sort_order: formData.get("sort_order") ?? 0,
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Periksa kembali isian formulir.",
    };
  }

  const removedImage = formData.get("remove_image") === "on";
  let fileUrl = removedImage
    ? null
    : String(formData.get("image_current") ?? "").trim() || null;

  const imageFile = formData.get("image_file");
  if (imageFile instanceof File && imageFile.size > 0) {
    if (!imageFile.type.startsWith("image/")) {
      return { error: "Berkas foto sertifikat harus berupa gambar." };
    }
    if (imageFile.size > 5 * 1024 * 1024) {
      return { error: "Ukuran foto sertifikat maksimal 5 MB." };
    }

    const objectPath = `certifications/${safeFileBase(imageFile.name, "sertifikat")}-${crypto.randomUUID().slice(0, 8)}.${imageExtension(imageFile)}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(objectPath, imageFile, { contentType: imageFile.type });

    if (uploadError) {
      return { error: `Upload foto sertifikat gagal: ${uploadError.message}` };
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(objectPath);
    fileUrl = data.publicUrl;
  }

  const payload = {
    name: parsed.data.name,
    issuer: parsed.data.issuer,
    issued_at: parsed.data.issued_at || null,
    credential_url: parsed.data.credential_url || null,
    file_url: fileUrl,
    description: parsed.data.description || null,
    credential_id: parsed.data.credential_id || null,
    score: parsed.data.score || null,
    sort_order: parsed.data.sort_order,
  };

  const save = (data: Partial<typeof payload>) =>
    id
      ? supabase.from("certifications").update(data).eq("id", id)
      : supabase.from("certifications").insert(data);

  let { error } = await save(payload);

  // Kolom description/credential_id/score belum ada bila migrasi 0006 belum dijalankan.
  if (error?.code === "PGRST204") {
    const withoutNewColumns = { ...payload };
    delete (withoutNewColumns as { description?: unknown }).description;
    delete (withoutNewColumns as { credential_id?: unknown }).credential_id;
    delete (withoutNewColumns as { score?: unknown }).score;
    ({ error } = await save(withoutNewColumns));
  }

  if (error) return { error: error.message };

  revalidateContent();
  redirect("/admin/certifications");
}

export async function deleteCertification(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await supabase.from("certifications").delete().eq("id", id);
  revalidateContent();
  redirect("/admin/certifications");
}

export async function saveProfile(
  _previousState: FormState,
  formData: FormData,
): Promise<FormState> {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();

  const parsed = profileSchema.safeParse({
    full_name: formData.get("full_name"),
    headline: formData.get("headline"),
    bio: formData.get("bio"),
    location: formData.get("location"),
    email: formData.get("email"),
    linkedin_url: formData.get("linkedin_url"),
    github_url: formData.get("github_url"),
    cv_url: formData.get("cv_url"),
    availability: formData.get("availability"),
  });

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Periksa kembali isian formulir.",
    };
  }

  const removedPhoto = formData.get("remove_photo") === "on";
  let photoUrl = removedPhoto
    ? null
    : String(formData.get("photo_current") ?? "").trim() || null;

  const photoFile = formData.get("photo_file");
  if (photoFile instanceof File && photoFile.size > 0) {
    if (!photoFile.type.startsWith("image/")) {
      return { error: "Berkas foto profil harus berupa gambar." };
    }
    if (photoFile.size > 5 * 1024 * 1024) {
      return { error: "Ukuran foto profil maksimal 5 MB." };
    }

    const objectPath = `profile/${safeFileBase(photoFile.name, "profil")}-${crypto.randomUUID().slice(0, 8)}.${imageExtension(photoFile)}`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(objectPath, photoFile, { contentType: photoFile.type });

    if (uploadError) {
      return { error: `Upload foto profil gagal: ${uploadError.message}` };
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(objectPath);
    photoUrl = data.publicUrl;
  }

  let cvUrl = parsed.data.cv_url || null;
  const cvFile = formData.get("cv_file");
  if (cvFile instanceof File && cvFile.size > 0) {
    const isPdf =
      cvFile.type === "application/pdf" || /\.pdf$/i.test(cvFile.name);
    if (!isPdf) {
      return { error: "Berkas CV harus berupa PDF." };
    }
    if (cvFile.size > 10 * 1024 * 1024) {
      return { error: "Ukuran berkas CV maksimal 10 MB." };
    }

    const objectPath = `cv/${safeFileBase(cvFile.name, "cv")}-${crypto.randomUUID().slice(0, 8)}.pdf`;

    const { error: uploadError } = await supabase.storage
      .from("portfolio")
      .upload(objectPath, cvFile, { contentType: "application/pdf" });

    if (uploadError) {
      return { error: `Upload berkas CV gagal: ${uploadError.message}` };
    }

    const { data } = supabase.storage.from("portfolio").getPublicUrl(objectPath);
    cvUrl = data.publicUrl;
  }

  const payload = {
    full_name: parsed.data.full_name,
    headline: parsed.data.headline,
    bio: parsed.data.bio,
    location: parsed.data.location,
    email: parsed.data.email || null,
    linkedin_url: parsed.data.linkedin_url || null,
    github_url: parsed.data.github_url || null,
    photo_url: photoUrl,
    cv_url: cvUrl,
    availability: parsed.data.availability,
  };

  const { error } = id
    ? await supabase.from("profiles").update(payload).eq("id", id)
    : await supabase.from("profiles").insert(payload);

  if (error) return { error: error.message };

  revalidateContent();
  return { success: "Profil tersimpan." };
}
