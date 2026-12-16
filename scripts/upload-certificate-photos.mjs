#!/usr/bin/env node
/**
 * Unggah foto sertifikat ke Supabase Storage (`certifications/`).
 *
 * Pemakaian:
 *   node scripts/upload-certificate-photos.mjs "<folder-foto>"
 *
 * - Foto tidak dipotong; hanya diperkecil agar sisi terpanjang maksimal 1800 px.
 * - Semua dikonversi ke WebP (kualitas 86) dengan nama yang mudah dikenali.
 * - URL hasil ditulis ke `.certificate-photos.json` di root proyek.
 */

import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const ROOT = process.argv[2];
if (!ROOT || !fs.existsSync(ROOT)) {
  console.error(
    'Folder foto tidak ditemukan. Contoh: node scripts/upload-certificate-photos.mjs "C:\\path\\ke\\docs_web porto"',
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
const PREFIX = "certifications";
const MAX_SIDE = 1800;
const QUALITY = 86;

const FILES = [
  ["Sertifikat_Teknisi Muda Jaringan Komputer.jpg", "bnsp-teknisi-jaringan"],
  ["Sertifikat_AI Productivity and AI API Integration for Developers.jpg", "majubareng-ai-productivity"],
  ["Sertifikat_IT - AI Agent for Programming.jpg", "hacktiv8-ai-agent"],
  ["Foto-Magang/Sertifikat Magang.jpeg", "magang-dinas-cipta-karya"],
  ["Foto-Himatif/Sertifikat_Himatif.jpg", "himatif-penghargaan"],
  ["Sertifikat_BC400 - Introduction to the ABAP Workbench.jpeg", "sap-bc400"],
  ["Sertifikat_SAP Overview.jpg", "sap-overview"],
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

async function upload(name, buffer) {
  const objectPath = `${PREFIX}/${name}.webp`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(objectPath, buffer, { contentType: "image/webp", upsert: true });

  if (error) throw new Error(`${objectPath}: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);
  return data.publicUrl;
}

async function main() {
  const result = {};

  for (const [relative, name] of FILES) {
    const full = path.join(ROOT, relative);
    if (!fs.existsSync(full)) {
      console.warn(`! lewat: ${relative} tidak ditemukan`);
      continue;
    }

    const buffer = await toWebp(full);
    const url = await upload(name, buffer);
    result[name] = url;
    console.log(`✓ ${PREFIX}/${name}.webp (${(buffer.length / 1024).toFixed(0)} KB)`);
  }

  const out = path.join(process.cwd(), ".certificate-photos.json");
  fs.writeFileSync(out, JSON.stringify(result, null, 2));
  console.log(`\nURL disimpan di ${out}`);
}

main().catch((error) => {
  console.error("Gagal:", error.message);
  process.exit(1);
});
