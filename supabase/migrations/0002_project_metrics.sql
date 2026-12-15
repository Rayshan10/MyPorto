-- Metrik hasil proyek yang tampil sebagai angka besar di halaman detail.
-- Bentuk data: [{"value": "47.000", "label": "Baris data diaudit"}]

alter table public.projects
  add column if not exists metrics jsonb not null default '[]'::jsonb;

comment on column public.projects.metrics is
  'Daftar metrik hasil proyek: [{"value": "...", "label": "..."}]';

-- Isi metrik untuk proyek yang sudah ada. Hanya diisi bila masih kosong agar
-- perubahan dari panel admin tidak tertimpa saat migrasi dijalankan ulang.
update public.projects
set metrics = '[
  {"value": "47.000", "label": "Baris data diaudit"},
  {"value": "19–21 dtk", "label": "Waktu audit"},
  {"value": "88,5%", "label": "Pasangan pasti"},
  {"value": "59", "label": "Test otomatis"}
]'::jsonb
where slug = 'siadit' and metrics = '[]'::jsonb;

update public.projects
set metrics = '[
  {"value": "3", "label": "Kriteria SAW"},
  {"value": "40%", "label": "Bobot urgensi"},
  {"value": "35%", "label": "Bobot lama simpan"},
  {"value": "25%", "label": "Bobot keterlambatan"}
]'::jsonb
where slug = 'logitrack' and metrics = '[]'::jsonb;

update public.projects
set metrics = '[
  {"value": "3", "label": "Komponen aplikasi"},
  {"value": "2", "label": "Platform: web & mobile"},
  {"value": "1", "label": "Sumber data"}
]'::jsonb
where slug = 'inventra' and metrics = '[]'::jsonb;

update public.projects
set metrics = '[
  {"value": "0", "label": "Operator dibutuhkan"},
  {"value": "5", "label": "Tahap alur mandiri"},
  {"value": "3", "label": "Modul panel admin"}
]'::jsonb
where slug = 'snapbooth' and metrics = '[]'::jsonb;
