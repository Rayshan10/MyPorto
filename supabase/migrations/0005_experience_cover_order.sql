-- Urutan foto dokumentasi: foto utama tampil lebih dulu.
-- Magang  : foto sendiri memakai jaket merah.
-- HIMATIF : foto memakai kemeja putih saat sambutan.

update public.experiences
set photos = array[
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/magang/02-kantor.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/magang/01-tim-tpu.webp'
]::text[]
where company like 'Dinas Cipta Karya%';

update public.experiences
set photos = array[
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/03-sambutan.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/01-kelompok.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/02-kebersamaan.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/04-upacara.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/05-penyerahan-sk.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/06-potret.webp'
]::text[]
where company like 'HIMATIF%';
