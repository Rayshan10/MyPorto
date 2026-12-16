"use client";

import { useActionState } from "react";
import { saveCertification, saveSkill } from "@/lib/actions/content";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/admin/field";
import { FormMessage, SubmitButton } from "@/components/admin/form-parts";

export function SkillForm({
  skill,
  categories,
}: {
  skill?: { id: string; name: string; category: string; sort_order: number };
  categories: string[];
}) {
  const [state, formAction] = useActionState(saveSkill, {});

  return (
    <form action={formAction} className="space-y-4">
      {skill ? <input type="hidden" name="id" value={skill.id} /> : null}

      <FormMessage error={state.error} success={state.success} />

      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_6rem]">
        <Field label="Keahlian" htmlFor="name">
          <Input
            id="name"
            name="name"
            required
            defaultValue={skill?.name}
            placeholder="TypeScript"
          />
        </Field>

        <Field label="Kategori" htmlFor="category">
          <Input
            id="category"
            name="category"
            required
            list="skill-categories"
            defaultValue={skill?.category}
            placeholder="Bahasa"
          />
          <datalist id="skill-categories">
            {categories.map((category) => (
              <option key={category} value={category} />
            ))}
          </datalist>
        </Field>

        <Field label="Urutan" htmlFor="sort_order">
          <Input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={skill?.sort_order ?? 0}
          />
        </Field>
      </div>

      <SubmitButton className="w-full sm:w-auto">
        {skill ? "Simpan keahlian" : "Tambah keahlian"}
      </SubmitButton>
    </form>
  );
}

export function CertificationForm({
  certification,
}: {
  certification?: {
    id: string;
    name: string;
    issuer: string;
    issued_at: string;
    credential_url: string;
    description: string;
    credential_id: string;
    score: string;
    sort_order: number;
  };
}) {
  const [state, formAction] = useActionState(saveCertification, {});

  return (
    <form action={formAction} className="space-y-4">
      {certification ? (
        <input type="hidden" name="id" value={certification.id} />
      ) : null}

      <FormMessage error={state.error} success={state.success} />

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Nama sertifikasi" htmlFor="name">
          <Input
            id="name"
            name="name"
            required
            defaultValue={certification?.name}
            placeholder="Belajar Dasar Pemrograman Web"
          />
        </Field>

        <Field label="Penerbit" htmlFor="issuer">
          <Input
            id="issuer"
            name="issuer"
            required
            defaultValue={certification?.issuer}
            placeholder="Dicoding Indonesia"
          />
        </Field>

        <Field label="Tanggal terbit" htmlFor="issued_at">
          <Input
            id="issued_at"
            name="issued_at"
            type="date"
            defaultValue={certification?.issued_at}
          />
        </Field>

        <Field label="Urutan" htmlFor="sort_order">
          <Input
            id="sort_order"
            name="sort_order"
            type="number"
            defaultValue={certification?.sort_order ?? 0}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="Deskripsi singkat"
            htmlFor="description"
            hint="Tampil di kartu sertifikat (maks. 400 karakter)."
          >
            <Textarea
              id="description"
              name="description"
              rows={3}
              maxLength={400}
              defaultValue={certification?.description}
              placeholder="Program IBM SkillsBuild — 9 jam pembelajaran pengembangan AI agent untuk pemrograman."
            />
          </Field>
        </div>

        <Field label="ID kredensial" htmlFor="credential_id">
          <Input
            id="credential_id"
            name="credential_id"
            defaultValue={certification?.credential_id}
            placeholder="12410/H8/CSR/MBA2/X/2026"
          />
        </Field>

        <Field
          label="Nilai / badge"
          htmlFor="score"
          hint="Opsional — misalnya 'Nilai 94.98%'."
        >
          <Input
            id="score"
            name="score"
            defaultValue={certification?.score}
            placeholder="Nilai 94.98%"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="URL kredensial"
            htmlFor="credential_url"
            hint="Opsional - tautan sertifikat digital."
          >
            <Input
              id="credential_url"
              name="credential_url"
              type="url"
              defaultValue={certification?.credential_url}
              placeholder="https://..."
            />
          </Field>
        </div>
      </div>

      <SubmitButton className="w-full sm:w-auto">
        {certification ? "Simpan sertifikasi" : "Tambah sertifikasi"}
      </SubmitButton>
    </form>
  );
}
