#!/usr/bin/env node
/**
 * Unggah foto dokumentasi pengalaman ke Supabase Storage.
 *
 * Pemakaian:
 *   node scripts/upload-experience-photos.mjs "<folder-foto>"
 *
 * Aturan:
 * - Tiap grup memetakan folder sumber ke awalan penyimpanan `experiences/<nama>/`.
 * - Foto tidak dipotong: hanya diperkecil agar sisi terpanjang maksimal 1600 px.
 * - Semua berkas dikonversi ke WebP (kualitas 90) dengan nama bernomor agar
 *   urutannya jelas saat dipakai di halaman.
 * - Berkas sertifikat sengaja tidak diunggah di sini (menyusul di bagian Sertifikasi).
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const ROOT = process.argv[2];
if (!ROOT || !fs.existsSync(ROOT)) {
  console.error(
    'Folder foto tidak ditemukan. Contoh: node scripts/upload-experience-photos.mjs "C:\\path\\ke\\docs_web porto"',
  );
  process.exit(1);
}

function readEnv() {
  const file = path.join(process.cwd(), ".env.local");
  const env = {};
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
  return env;
}

const env = readEnv();
const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } },
);

const BUCKET = "portfolio";
const MAX_SIDE = 1600;
const QUALITY = 90;

const GROUPS = [
  {
    dir: "Foto-Magang",
    prefix: "experiences/magang",
    files: [
      ["Dokumentasi Magang.jpeg", "01-tim-tpu"],
      ["Foto Perusahaan.jpeg", "02-kantor"],
    ],
  },
  {
    dir: "Foto-Himatif",
    prefix: "experiences/himatif",
    files: [
      ["IMG_3461.JPG", "01-kelompok"],
      ["IMG_3468.JPG", "02-kebersamaan"],
      ["IMG_4088.JPG.jpeg", "03-sambutan"],
      ["IMG_0980.JPG", "04-upacara"],
      ["IMG_4037.JPG", "05-penyerahan-sk"],
      ["IMG_0681.JPG.jpeg", "06-potret"],
    ],
  },
];

async function toWebp(input) {
  return sharp(input)
    .rotate()
    .resize({
      width: MAX_SIDE,
      height: MAX_SIDE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: QUALITY })
    .toBuffer();
}

async function upload(prefix, fileName, buffer) {
  const objectPath = `${prefix}/${fileName}.webp`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(objectPath, buffer, { contentType: "image/webp", upsert: true });

  if (error) throw new Error(`${objectPath}: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);
  return data.publicUrl;
}

async function main() {
  const result = {};

  for (const group of GROUPS) {
    const urls = [];

    for (const [file, name] of group.files) {
      const full = path.join(ROOT, group.dir, file);
      if (!fs.existsSync(full)) {
        console.warn(`! lewat: ${group.dir}/${file} tidak ditemukan`);
        continue;
      }

      const buffer = await toWebp(full);
      const url = await upload(group.prefix, name, buffer);
      urls.push(url);
      console.log(`✓ ${group.prefix}/${name}.webp`);
    }

    result[group.prefix] = urls;
  }

  const out = path.join(process.cwd(), ".experience-photos.json");
  fs.writeFileSync(out, JSON.stringify(result, null, 2));
  console.log(`\nURL disimpan di ${out}`);
}

main().catch((error) => {
  console.error("Gagal:", error.message);
  process.exit(1);
});
