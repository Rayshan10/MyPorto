"use client";

import { useActionState } from "react";
import Image from "next/image";
import { saveProfile } from "@/lib/actions/content";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/admin/field";
import { FormMessage, SubmitButton } from "@/components/admin/form-parts";
import { useImageCompression } from "@/components/admin/use-image-compression";

export type ProfileFormValues = {
  id: string;
  full_name: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  linkedin_url: string;
  github_url: string;
  photo_url: string;
  cv_url: string;
  availability: string;
};

export function ProfileForm({ profile }: { profile: ProfileFormValues }) {
  const [state, formAction] = useActionState(saveProfile, {});
  const photo = useImageCompression(1600);
  const previewPhoto = profile.photo_url || "/images/foto-formal.webp";

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="id" value={profile.id} />

      <FormMessage error={state.error} success={state.success} />

      <div className="rounded-xl border border-border bg-card p-5">
        <h2 className="mb-4 text-sm font-semibold">Foto profil</h2>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
            <Image
              src={previewPhoto}
              alt="Pratinjau foto profil"
              fill
              sizes="96px"
              className="object-cover object-[50%_12%]"
              unoptimized
            />
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <Field
              label="Ganti foto profil"
              htmlFor="photo_file"
              hint="JPG/PNG/WebP, maksimal 4 MB. Gambar besar dikompres otomatis."
            >
              <input
                id="photo_file"
                name="photo_file"
                type="file"
                accept="image/*"
                onChange={photo.onChange}
                className="block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-sm"
              />
            </Field>

            {photo.busy ? (
              <p className="text-xs text-muted-foreground">Memproses gambar...</p>
            ) : null}
            {photo.error ? <FormMessage error={photo.error} /> : null}

            <input
              type="hidden"
              name="photo_current"
              value={profile.photo_url}
            />

            {profile.photo_url ? (
              <label className="flex items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  name="remove_photo"
                  className="size-3.5 accent-primary"
                />
                Hapus foto unggahan (kembali ke foto bawaan)
              </label>
            ) : (
              <p className="text-xs text-muted-foreground">
                Saat ini memakai foto bawaan.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nama lengkap" htmlFor="full_name">
            <Input
              id="full_name"
              name="full_name"
              required
              defaultValue={profile.full_name}
            />
          </Field>

          <Field label="Headline" htmlFor="headline">
            <Input
              id="headline"
              name="headline"
              defaultValue={profile.headline}
              placeholder="Fullstack Web Developer"
            />
          </Field>

          <Field label="Lokasi" htmlFor="location">
            <Input
              id="location"
              name="location"
              defaultValue={profile.location}
            />
          </Field>

          <Field label="Status ketersediaan" htmlFor="availability">
            <Input
              id="availability"
              name="availability"
              defaultValue={profile.availability}
              placeholder="Terbuka untuk peluang full-time"
            />
          </Field>

          <Field label="Email publik" htmlFor="email">
            <Input
              id="email"
              name="email"
              type="email"
              defaultValue={profile.email}
            />
          </Field>

          <Field label="URL LinkedIn" htmlFor="linkedin_url">
            <Input
              id="linkedin_url"
              name="linkedin_url"
              type="url"
              defaultValue={profile.linkedin_url}
            />
          </Field>

          <Field label="URL GitHub" htmlFor="github_url">
            <Input
              id="github_url"
              name="github_url"
              type="url"
              defaultValue={profile.github_url}
            />
          </Field>

          <div className="space-y-3 sm:col-span-2">
            <Field
              label="URL CV (PDF)"
              htmlFor="cv_url"
              hint="Kosongkan kolom ini (dan jangan unggah berkas) untuk menyembunyikan tombol Unduh CV di situs."
            >
              <Input
                id="cv_url"
                name="cv_url"
                type="url"
                defaultValue={profile.cv_url}
                placeholder="https://.../CV-Rayshan-Gani-Putra.pdf"
              />
            </Field>

            <Field
              label="Unggah berkas CV baru"
              htmlFor="cv_file"
              hint="PDF, maksimal 4 MB. Jika diunggah, URL CV di atas otomatis diganti."
            >
              <input
                id="cv_file"
                name="cv_file"
                type="file"
                accept="application/pdf,.pdf"
                className="block w-full rounded-lg border border-border bg-background px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-1 file:text-sm"
              />
            </Field>

            {profile.cv_url ? (
              <p className="text-xs text-muted-foreground">
                CV saat ini:{" "}
                <a
                  href={profile.cv_url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-primary hover:underline"
                >
                  buka berkas
                </a>
              </p>
            ) : null}
          </div>

          <div className="sm:col-span-2">
            <Field
              label="Bio"
              htmlFor="bio"
              hint="Pisahkan paragraf dengan satu baris kosong."
            >
              <Textarea
                id="bio"
                name="bio"
                rows={8}
                defaultValue={profile.bio}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <SubmitButton disabled={photo.busy}>Simpan profil</SubmitButton>
      </div>
    </form>
  );
}
