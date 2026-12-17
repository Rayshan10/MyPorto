"use client";

import { useActionState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { saveExperience } from "@/lib/actions/content";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/admin/field";
import { FormMessage, SubmitButton } from "@/components/admin/form-parts";
import { useImageCompression } from "@/components/admin/use-image-compression";

export type ExperienceFormValues = {
  id: string;
  company: string;
  role: string;
  employment_type: string;
  location: string;
  start_date: string;
  end_date: string;
  description: string;
  detail: string[];
  highlights: string[];
  tech: string[];
  metrics: string;
  photos: string[];
  sort_order: number;
};

export function ExperienceForm({
  experience,
}: {
  experience?: ExperienceFormValues;
}) {
  const [state, formAction] = useActionState(saveExperience, {});
  const images = useImageCompression(1920);

  return (
    <form action={formAction} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button asChild variant="ghost" size="sm" className="h-8 -ml-2">
          <Link href="/admin/experiences">
            <ArrowLeft className="size-4" />
            Kembali
          </Link>
        </Button>
        <SubmitButton disabled={images.busy}>
          {experience ? "Simpan perubahan" : "Tambah pengalaman"}
        </SubmitButton>
      </div>

      {experience ? <input type="hidden" name="id" value={experience.id} /> : null}

      <FormMessage error={state.error} success={state.success} />

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Instansi" htmlFor="company">
            <Input
              id="company"
              name="company"
              required
              defaultValue={experience?.company}
              placeholder="Nama perusahaan / organisasi"
            />
          </Field>

          <Field label="Peran" htmlFor="role">
            <Input
              id="role"
              name="role"
              required
              defaultValue={experience?.role}
              placeholder="Backend Developer"
            />
          </Field>

          <Field label="Jenis" htmlFor="employment_type">
            <Input
              id="employment_type"
              name="employment_type"
              defaultValue={experience?.employment_type}
              placeholder="Magang / Full-time / Organisasi"
            />
          </Field>

          <Field label="Lokasi" htmlFor="location">
            <Input
              id="location"
              name="location"
              defaultValue={experience?.location}
              placeholder="Bandung, Indonesia"
            />
          </Field>

          <Field label="Mulai" htmlFor="start_date">
            <Input
              id="start_date"
              name="start_date"
              type="date"
              required
              defaultValue={experience?.start_date}
            />
          </Field>

          <Field label="Selesai" htmlFor="end_date" hint="Kosongkan bila masih berjalan.">
            <Input
              id="end_date"
              name="end_date"
              type="date"
              defaultValue={experience?.end_date}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field label="Deskripsi" htmlFor="description">
              <Textarea
                id="description"
                name="description"
                rows={3}
                defaultValue={experience?.description}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Cerita detail (pop-up)"
              htmlFor="detail"
              hint="Satu paragraf per baris. Tampil di pop-up dokumentasi."
            >
              <Textarea
                id="detail"
                name="detail"
                rows={5}
                defaultValue={experience?.detail.join("\n")}
              />
            </Field>
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Poin pencapaian"
              htmlFor="highlights"
              hint="Satu poin per baris."
            >
              <Textarea
                id="highlights"
                name="highlights"
                rows={4}
                defaultValue={experience?.highlights.join("\n")}
              />
            </Field>
          </div>

          <Field label="Teknologi / keahlian" htmlFor="tech" hint="Pisahkan dengan koma.">
            <Input
              id="tech"
              name="tech"
              defaultValue={experience?.tech.join(", ")}
            />
          </Field>

          <Field label="Urutan" htmlFor="sort_order" hint="Angka kecil tampil lebih dulu.">
            <Input
              id="sort_order"
              name="sort_order"
              type="number"
              defaultValue={experience?.sort_order ?? 0}
            />
          </Field>

          <div className="sm:col-span-2">
            <Field
              label="Metrik dampak"
              htmlFor="metrics"
              hint='Satu metrik per baris dengan format "nilai | label". Tampil sebagai angka merah di bagian pengalaman.'
            >
              <Textarea
                id="metrics"
                name="metrics"
                rows={3}
                defaultValue={experience?.metrics}
                placeholder={"47.000 | Baris data diaudit\n59 | Test otomatis"}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-sm font-semibold">Dokumentasi</h2>

        {experience && experience.photos.length > 0 ? (
          <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {experience.photos.map((url) => (
              <label
                key={url}
                className="overflow-hidden rounded-lg border border-border bg-background"
              >
                <input type="hidden" name="photos_current" value={url} />
                <Image
                  src={url}
                  alt=""
                  width={320}
                  height={240}
                  unoptimized
                  className="aspect-4/3 w-full object-cover"
                />
                <span className="flex items-center gap-2 px-2 py-1.5 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    name="remove_photos"
                    value={url}
                    className="size-3.5"
                  />
                  Hapus
                </span>
              </label>
            ))}
          </div>
        ) : (
          <p className="mb-4 text-sm text-muted-foreground">
            Belum ada foto dokumentasi.
          </p>
        )}

        <Field
          label="Tambah foto"
          htmlFor="photo_files"
          hint="Bisa pilih beberapa sekaligus. Maksimal 4 MB per foto; gambar besar dikompres otomatis."
        >
          <input
            id="photo_files"
            name="photo_files"
            type="file"
            accept="image/*"
            multiple
            onChange={images.onChange}
            className="block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-sm"
          />
        </Field>

        {images.busy ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Memproses gambar...
          </p>
        ) : null}
        {images.error ? (
          <div className="mt-3">
            <FormMessage error={images.error} />
          </div>
        ) : null}
      </div>

      <div className="flex justify-end">
        <SubmitButton disabled={images.busy}>
          {experience ? "Simpan perubahan" : "Tambah pengalaman"}
        </SubmitButton>
      </div>
    </form>
  );
}
