-- Foto dokumentasi dan metrik dampak untuk bagian Pengalaman.
-- Bentuk metrics: [{"value": "47", "label": "Pengurus"}]
-- Bentuk photos : array URL publik Supabase Storage, urut sesuai tampilan.

alter table public.experiences
  add column if not exists photos text[] not null default '{}',
  add column if not exists metrics jsonb not null default '[]'::jsonb;

comment on column public.experiences.photos is
  'URL foto dokumentasi, urut sesuai tampilan di bagian Pengalaman.';
comment on column public.experiences.metrics is
  'Metrik dampak: [{"value": "...", "label": "..."}]';

-- Magang — Dinas Cipta Karya
update public.experiences
set
  metrics = '[
    {"value": "47.000", "label": "Baris data diaudit"},
    {"value": "19–21 dtk", "label": "Waktu audit"},
    {"value": "59", "label": "Test otomatis"}
  ]'::jsonb
where company like 'Dinas Cipta Karya%' and metrics = '[]'::jsonb;

update public.experiences
set photos = array[
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/magang/01-tim-tpu.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/magang/02-kantor.webp'
]::text[]
where company like 'Dinas Cipta Karya%' and photos = '{}'::text[];

-- HIMATIF ULBI
update public.experiences
set
  metrics = '[
    {"value": "47", "label": "Pengurus"},
    {"value": "6", "label": "Departemen"},
    {"value": "21", "label": "Program kerja"}
  ]'::jsonb
where company like 'HIMATIF%' and metrics = '[]'::jsonb;

update public.experiences
set photos = array[
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/01-kelompok.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/02-kebersamaan.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/03-sambutan.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/04-upacara.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/05-penyerahan-sk.webp',
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/experiences/himatif/06-potret.webp'
]::text[]
where company like 'HIMATIF%' and photos = '{}'::text[];
