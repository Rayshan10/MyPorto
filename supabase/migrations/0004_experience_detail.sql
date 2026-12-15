-- Cerita detail untuk pop-up dokumentasi di bagian Pengalaman.
-- Bentuk detail: array paragraf, urut sesuai tampilan.

alter table public.experiences
  add column if not exists detail text[] not null default '{}';

comment on column public.experiences.detail is
  'Paragraf cerita detail yang tampil di pop-up dokumentasi pengalaman.';

-- Magang — Dinas Cipta Karya
update public.experiences
set detail = array[
  'SiAdit lahir dari satu masalah sederhana: data pemakaman TPU Pandu masih tersebar di banyak berkas, sehingga audit dan sinkronisasi data memakan waktu. Saya masuk sebagai backend developer untuk membangun fondasi sistem yang menyatukan data tersebut dalam satu sumber.',
  'Tanggung jawab saya mencakup perancangan skema database MySQL, autentikasi, dan Role-Based Access Control untuk tiga peran — admin, kepala TPU, dan kepala UPTD — sehingga setiap pengguna hanya melihat dan mengubah data sesuai kewenangannya.',
  'Bagian paling menantang adalah mesin pencocokan data. Sistem harus mengklasifikasikan lebih dari 47.000 baris data secara otomatis, dan pada dataset aktual proses audit selesai dalam 19–21 detik. Pekerjaan saya tutup dengan 59 test otomatis, termasuk regresi untuk tanggal ganda dan double-claim.'
]::text[]
where company like 'Dinas Cipta Karya%' and detail = '{}'::text[];

-- HIMATIF ULBI
update public.experiences
set detail = array[
  'Saya memimpin HIMATIF ULBI periode 2025/2026 bersama 47 pengurus yang tersebar di 6 departemen. Fokus saya bukan hanya menjalankan program kerja, tetapi memastikan setiap departemen punya arah dan ritme kerja yang jelas.',
  'Bersama pengurus, saya menginisiasi 21 program kerja dan 6 agenda kerja, termasuk pembaruan sistem kaderisasi untuk mendukung regenerasi anggota. Saya juga membangun forum diskusi dan jalur penyaluran aspirasi mahasiswa.',
  'Selain program internal, saya menjaga kolaborasi dengan himpunan lain di dalam maupun luar kampus, serta memastikan keputusan organisasi diambil lewat musyawarah yang terbuka.'
]::text[]
where company like 'HIMATIF%' and detail = '{}'::text[];
