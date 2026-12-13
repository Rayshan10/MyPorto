#!/usr/bin/env node
/**
 * Unggah screenshot proyek ke Supabase Storage dan simpan URL-nya ke database.
 *
 * Pemakaian:
 *   node scripts/upload-project-images.mjs "<folder-foto>"
 *
 * Aturan:
 * - Setiap subfolder `Foto-<Nama>` dipetakan ke slug proyek (huruf kecil).
 * - `sampul.png` menjadi cover (`thumbnail_url`) dan tidak diulang di galeri.
 * - Gambar yang lebih tinggi dari 16:9 dipecah menjadi beberapa bagian 16:9
 *   (dipakai untuk screenshot halaman panjang seperti HydroDash).
 * - Semua berkas dikonversi ke WebP (maks 1600 px) lalu diunggah ke
 *   `portfolio/projects/<slug>/`.
 */

import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";

const ROOT = process.argv[2];
if (!ROOT || !fs.existsSync(ROOT)) {
  console.error('Folder foto tidak ditemukan. Contoh: node scripts/upload-project-images.mjs "C:\\path\\ke\\folder"');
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
const MAX_WIDTH = 1600;
const QUALITY = 92;

function slugify(name) {
  return name
    .toLowerCase()
    .replace(/\.(png|jpe?g|webp)$/i, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function folderToSlug(folder) {
  return folder.replace(/^foto-/i, "").toLowerCase();
}

function sortNames(a, b) {
  return a.localeCompare(b, "en", { numeric: true });
}

async function toWebp(input) {
  return sharp(input)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toBuffer();
}

/** Pecah gambar menjadi beberapa potongan 16:9 bila terlalu tinggi. */
async function tiles(input) {
  const meta = await sharp(input).metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  const ratio = width / height;

  // Hanya tangkapan layar desktop yang sangat panjang (halaman penuh) yang
  // dipecah. Screenshot HP tetap utuh karena lebarnya kecil.
  const isLongDesktopPage = width >= 1000 && ratio < 1.5;

  if (!isLongDesktopPage) {
    return [{ buffer: await toWebp(input), suffix: "" }];
  }

  const tileHeight = Math.round((width * 9) / 16);
  const parts = Math.ceil(height / tileHeight);
  const out = [];

  for (let index = 0; index < parts; index += 1) {
    const top = index * tileHeight;
    const extractHeight = Math.min(tileHeight, height - top);
    if (extractHeight < 60) continue;

    const buffer = await sharp(input)
      .extract({ left: 0, top, width, height: extractHeight })
      .webp({ quality: QUALITY })
      .toBuffer();

    out.push({ buffer, suffix: `-${index + 1}` });
  }

  return out;
}

async function upload(slug, fileName, buffer) {
  const objectPath = `projects/${slug}/${fileName}`;
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(objectPath, buffer, { contentType: "image/webp", upsert: true });

  if (error) throw new Error(`${objectPath}: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(objectPath);
  return data.publicUrl;
}

async function main() {
  const folders = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^foto-/i.test(entry.name))
    .map((entry) => entry.name);

  const report = [];

  for (const folder of folders) {
    const slug = folderToSlug(folder);
    const dir = path.join(ROOT, folder);
    const files = fs
      .readdirSync(dir)
      .filter((name) => /\.(png|jpe?g|webp)$/i.test(name))
      .sort(sortNames);

    if (files.length === 0) continue;

    const coverFile = files.find((name) => /^sampul\./i.test(name));
    const hashOf = (name) =>
      createHash("sha256")
        .update(fs.readFileSync(path.join(dir, name)))
        .digest("hex");
    const coverHash = coverFile ? hashOf(coverFile) : null;

    // `sampul.png` biasanya salinan salah satu screenshot. Cari kembarannya
    // agar cover memakai berkas bernomor — dengan begitu urutan foto di halaman
    // detail tetap mengikuti nomor screenshot.
    const coverTwin = coverFile
      ? files.find((name) => name !== coverFile && hashOf(name) === coverHash)
      : null;

    const shotFiles = files.filter((name) => name !== coverFile);

    let coverUrl = null;
    const gallery = [];
    const uploaded = new Set();

    for (const file of shotFiles) {
      const full = path.join(dir, file);
      const base = slugify(file);
      const parts = await tiles(full);
      const urls = [];

      for (const part of parts) {
        const fileName = `${base}${part.suffix}.webp`;
        urls.push(await upload(slug, fileName, part.buffer));
        uploaded.add(fileName);
      }

      if (file === coverTwin) {
        coverUrl = urls[0];
        gallery.push(...urls.slice(1));
      } else {
        gallery.push(...urls);
      }
    }

    if (coverFile && !coverTwin) {
      // Sampul unik: beri awalan 00 supaya tampil paling depan.
      const full = path.join(dir, coverFile);
      const buffer = await sharp(full)
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toBuffer();
      coverUrl = await upload(slug, "00-cover.webp", buffer);
      uploaded.add("00-cover.webp");
    } else if (!coverFile && gallery.length > 0) {
      // Proyek tanpa sampul: potongan pertama dipakai sebagai cover.
      coverUrl = gallery.shift();
    }

    const { error } = await supabase
      .from("projects")
      .update({ thumbnail_url: coverUrl, gallery })
      .eq("slug", slug);

    if (error) throw new Error(`update ${slug}: ${error.message}`);

    // Bersihkan berkas lama yang tidak lagi dipakai (mis. screenshot duplikat).
    const { data: listed } = await supabase.storage
      .from(BUCKET)
      .list(`projects/${slug}`, { limit: 200 });
    const stale = (listed ?? [])
      .filter((object) => !uploaded.has(object.name))
      .map((object) => `projects/${slug}/${object.name}`);
    if (stale.length > 0) {
      await supabase.storage.from(BUCKET).remove(stale);
    }

    report.push({ slug, cover: Boolean(coverUrl), gallery: gallery.length });
    console.log(`✓ ${slug}: cover ${coverUrl ? "ada" : "kosong"}, ${gallery.length} foto galeri`);
  }

  console.log("\nRingkasan:");
  for (const row of report) {
    console.log(`  ${row.slug.padEnd(12)} galeri=${String(row.gallery).padStart(2)}`);
  }
}

main().catch((error) => {
  console.error("Gagal:", error.message);
  process.exit(1);
});
