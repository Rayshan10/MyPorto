-- Detail sertifikat untuk kartu carousel di section Sertifikasi:
-- deskripsi singkat, nomor/ID kredensial, dan badge nilai (opsional).
-- Foto sertifikat disimpan di kolom `file_url` yang sudah ada.
-- Jalankan berkas ini di Supabase SQL Editor.

alter table public.certifications
  add column if not exists description text,
  add column if not exists credential_id text,
  add column if not exists score text,
  add column if not exists updated_at timestamptz not null default now();

-- 1. Perbarui baris yang sudah ada.
update public.certifications
set
  issuer = 'BNSP — LSP Universitas Logistik dan Bisnis Internasional',
  issued_at = '2026-10-29',
  description = 'Sertifikat kompetensi bidang Jaringan Komputer yang diakui BNSP, berlaku tiga tahun sejak diterbitkan.',
  credential_id = 'No. Reg. JIK.215.00062.2026',
  file_url = 'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/bnsp-teknisi-jaringan.webp',
  sort_order = 1
where name = 'Teknisi Muda Jaringan Komputer';

update public.certifications
set
  issuer = 'Hacktiv8 Indonesia × IBM SkillsBuild',
  issued_at = '2026-07-28',
  description = 'Program IBM SkillsBuild University Education — 9 jam pembelajaran pengembangan AI agent untuk pemrograman, dengan proyek akhir.',
  credential_id = '01896/H8/CSR/ISUE/V/2026',
  file_url = 'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/hacktiv8-ai-agent.webp',
  sort_order = 2
where name = 'AI Agent for Programming';

update public.certifications
set
  issued_at = '2025-07-21',
  description = 'Kursus SAP University Partnership Program melalui EDUGATE — dasar-dasar pemrograman dan ABAP Workbench.',
  credential_id = 'SAP ID 613230036',
  file_url = 'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/sap-bc400.webp',
  sort_order = 5
where name = 'BC400 — Introduction to the ABAP Workbench';

update public.certifications
set
  issued_at = '2024-01-22',
  description = 'Kursus pengenalan ekosistem dan modul SAP melalui SAP University Partnership Program di EDUGATE.',
  credential_id = 'SAP ID 613230036',
  file_url = 'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/sap-overview.webp',
  sort_order = 6
where name = 'SAP01 — SAP Overview';

-- 2. Tambahkan sertifikat yang belum ada di tabel.
insert into public.certifications (name, issuer, issued_at, credential_url, file_url, description, credential_id, score, sort_order)
select
  'AI Productivity and AI API Integration for Developers',
  'Hacktiv8 Indonesia',
  '2026-10-27',
  null,
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/majubareng-ai-productivity.webp',
  'Program Maju Bareng AI oleh Hacktiv8 — 10 jam pembelajaran produktivitas AI dan integrasi API AI untuk developer, ditutup dengan proyek akhir.',
  '12410/H8/CSR/MBA2/X/2026',
  null,
  0
where not exists (
  select 1 from public.certifications
  where name = 'AI Productivity and AI API Integration for Developers'
);

insert into public.certifications (name, issuer, issued_at, credential_url, file_url, description, credential_id, score, sort_order)
select
  'Surat Keterangan Kuliah Praktik Kerja',
  'Dinas Cipta Karya, Bina Konstruksi dan Tata Ruang Kota Bandung',
  '2026-07-08',
  null,
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/magang-dinas-cipta-karya.webp',
  'Keterangan selesai melaksanakan Kuliah Praktik Kerja sebagai pengembang backend SiAdit, 9 Maret – 12 Juni 2026.',
  'B/PK.03.04.05/3351-DICIPTABINTAR/VI/2026',
  null,
  3
where not exists (
  select 1 from public.certifications
  where name = 'Surat Keterangan Kuliah Praktik Kerja'
);

insert into public.certifications (name, issuer, issued_at, credential_url, file_url, description, credential_id, score, sort_order)
select
  'Sertifikat Penghargaan Ketua Umum HIMATIF',
  'HIMATIF Universitas Logistik dan Bisnis Internasional',
  '2026-06-23',
  null,
  'https://xnrwzicdpzrjarfqjtfk.supabase.co/storage/v1/object/public/portfolio/certifications/himatif-penghargaan.webp',
  'Penghargaan atas dedikasi menjabat sebagai Ketua Umum Himpunan Mahasiswa Teknik Informatika periode 2025/2026.',
  '001/PENG/DEMISIONER/HIMATIF-23/ULBI/VII/2026',
  null,
  4
where not exists (
  select 1 from public.certifications
  where name = 'Sertifikat Penghargaan Ketua Umum HIMATIF'
);
