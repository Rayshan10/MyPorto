import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const file = path.join(process.cwd(), ".env.local");
const env = {};
for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
  const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, "");
}

const supabase = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false } },
);

const base = `${env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/portfolio/experiences`;
const groups = [
  {
    match: "Dinas Cipta Karya%",
    photos: [`${base}/magang/02-kantor.webp`, `${base}/magang/01-tim-tpu.webp`],
  },
  {
    match: "HIMATIF%",
    photos: [
      `${base}/himatif/03-sambutan.webp`,
      `${base}/himatif/01-kelompok.webp`,
      `${base}/himatif/02-kebersamaan.webp`,
      `${base}/himatif/04-upacara.webp`,
      `${base}/himatif/05-penyerahan-sk.webp`,
      `${base}/himatif/06-potret.webp`,
    ],
  },
];

for (const group of groups) {
  const { data, error } = await supabase
    .from("experiences")
    .update({ photos: group.photos })
    .like("company", group.match)
    .select("role, photos");

  if (error) {
    console.error("GAGAL", group.match, error.message);
    process.exitCode = 1;
    continue;
  }

  for (const row of data) {
    console.log(`${row.role}: ${row.photos.length} foto, utama=${row.photos[0].split("/").pop()}`);
  }
}
