import Link from "next/link";
import Image from "next/image";
import { Award, ExternalLink, Pencil } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { deleteCertification } from "@/lib/actions/content";
import { AdminPageHeader, EmptyState } from "@/components/admin/page-header";
import { CertificationForm } from "@/components/admin/simple-forms";
import { DeleteForm } from "@/components/admin/delete-form";
import { AdminNotice } from "@/components/admin/notice";
import { Button } from "@/components/ui/button";
import { fallbackCertifications } from "@/lib/data/fallback";

export const dynamic = "force-dynamic";

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Intl.DateTimeFormat("id-ID", {
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export default async function AdminCertificationsPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const { edit } = await searchParams;
  const supabase = await createClient();
  const [{ data: certifications, error }, { error: detailsError }] =
    await Promise.all([
      supabase
        .from("certifications")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("issued_at", { ascending: false }),
      supabase.from("certifications").select("description, updated_at").limit(1),
    ]);

  const migrationMissing = detailsError?.code === "42703";
  const catalog = new Map(
    fallbackCertifications.map((item) => [item.name.toLowerCase(), item]),
  );

  const rows = (certifications ?? []).map((row) => {
    const extra = catalog.get(String(row.name ?? "").toLowerCase());
    return {
      id: row.id as string,
      name: (row.name as string | null) ?? "",
      issuer: (row.issuer as string | null) ?? "",
      issued_at: (row.issued_at as string | null) ?? "",
      credential_url: (row.credential_url as string | null) ?? "",
      description: migrationMissing
        ? (row.description as string | null) || extra?.description || ""
        : ((row.description as string | null) ?? ""),
      credential_id: migrationMissing
        ? (row.credential_id as string | null) || extra?.credential_id || ""
        : ((row.credential_id as string | null) ?? ""),
      score: migrationMissing
        ? (row.score as string | null) || extra?.score || ""
        : ((row.score as string | null) ?? ""),
      image_url:
        migrationMissing
          ? (row.file_url as string | null) || extra?.image_url || ""
          : ((row.file_url as string | null) ?? ""),
      sort_order: (row.sort_order as number | null) ?? 0,
    };
  });

  const editing = rows.find((item) => item.id === edit);

  return (
    <div>
      <AdminPageHeader
        title="Sertifikasi"
        description="Daftar sertifikat dan pelatihan yang sudah diselesaikan."
      />

      {migrationMissing ? (
        <AdminNotice
          variant="warning"
          title="Migrasi database 0006 belum dijalankan"
          className="mb-6"
        >
          Jalankan berkas{" "}
          <code className="rounded bg-amber-500/15 px-1 py-0.5 font-mono text-xs">
            supabase/migrations/0006_certification_details.sql
          </code>{" "}
          di Supabase SQL Editor. Sebelum migrasi dijalankan, deskripsi, ID
          kredensial, nilai/badge, dan tiga sertifikat baru belum tersimpan di
          database dan hanya tampil dari katalog sementara. Migrasi ini juga
          menambahkan kolom updated_at yang dibutuhkan trigger update.
        </AdminNotice>
      ) : null}

      {error ? (
        <AdminNotice variant="error">{error.message}</AdminNotice>
      ) : null}

      <section className="mb-6 rounded-xl border border-border bg-card p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold">
            {editing ? "Ubah sertifikasi" : "Tambah sertifikasi"}
          </h2>
          {editing ? (
            <Button asChild variant="ghost" size="sm" className="h-8">
              <Link href="/admin/certifications">Batal</Link>
            </Button>
          ) : null}
        </div>

        <CertificationForm
          key={editing?.id ?? "new"}
          certification={
            editing
              ? {
                  id: editing.id,
                  name: editing.name,
                  issuer: editing.issuer,
                  issued_at: editing.issued_at,
                  credential_url: editing.credential_url,
                  description: editing.description,
                  credential_id: editing.credential_id,
                  score: editing.score,
                  image_url: editing.image_url,
                  sort_order: editing.sort_order,
                }
              : undefined
          }
        />
      </section>

      {rows.length === 0 ? (
        <EmptyState
          title="Belum ada sertifikasi"
          description="Tambahkan sertifikat pertama lewat formulir di atas."
        />
      ) : (
        <div className="space-y-2">
          {rows.map((certification) => (
            <div
              key={certification.id}
              className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex min-w-0 items-start gap-3">
                <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                  {certification.image_url ? (
                    <Image
                      src={certification.image_url}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                      unoptimized
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-muted-foreground">
                      <Award className="size-4" />
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-medium">{certification.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {certification.issuer}
                    {certification.issued_at
                      ? ` · ${formatDate(certification.issued_at)}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {certification.credential_url ? (
                  <Button
                    asChild
                    variant="ghost"
                    size="icon-sm"
                    className="text-muted-foreground"
                    title="Buka kredensial"
                  >
                    <Link
                      href={certification.credential_url}
                      target="_blank"
                      aria-label="Buka kredensial"
                    >
                      <ExternalLink className="size-4" />
                    </Link>
                  </Button>
                ) : null}
                <Button
                  asChild
                  variant="ghost"
                  size="icon-sm"
                  className="text-muted-foreground"
                  title="Ubah sertifikasi"
                >
                  <Link
                    href={`/admin/certifications?edit=${certification.id}`}
                    aria-label="Ubah sertifikasi"
                  >
                    <Pencil className="size-4" />
                  </Link>
                </Button>
                <DeleteForm
                  action={deleteCertification}
                  id={certification.id}
                  confirmMessage={`Hapus sertifikasi "${certification.name}"?`}
                  label="Hapus sertifikasi"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
