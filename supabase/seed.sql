-- MyPorto — data awal
-- Jalankan SETELAH supabase/migrations/0001_init.sql.
-- Aman dijalankan berulang: data hanya dimasukkan bila belum ada.

-- Profil
do $$
begin
  if not exists (select 1 from public.profiles) then
    insert into public.profiles (full_name, headline, bio, location, email, linkedin_url, github_url, availability) values (
      'Rayshan Gani Putra',
      'Fullstack Web Developer',
      'Saya membangun sistem web yang menyelesaikan masalah operasional nyata. Selama magang di Dinas Cipta Karya, Bina Konstruksi dan Tata Ruang Kota Bandung, saya mengembangkan backend SiAdit — sistem audit data pemakaman yang mengubah pencocokan manual 47.000 baris Excel menjadi proses otomatis 19–21 detik.

Sebelumnya saya memimpin HIMATIF ULBI bersama 47 pengurus dan 21 program kerja. Saya terbiasa bekerja dari perancangan basis data, API, antarmuka, sampai deployment — dan menutup pekerjaan dengan pengujian, bukan asumsi.',
      'Bandung, Indonesia',
      'rayshangp@gmail.com',
      'https://www.linkedin.com/in/rayshannn/',
      'https://github.com/Rayshan10',
      'Terbuka untuk peluang full-time'
    );
  end if;
end $$;

-- Proyek
insert into public.projects (slug, title, summary, problem, solution, outcome, role, tech, repo_url, demo_url, year, featured, published, sort_order) values
  ('siadit', 'SiAdit — Sistem Informasi Audit Data', 'Sistem audit data pemakaman yang menggantikan pencocokan manual 47.000 baris Excel dengan mesin rekonsiliasi tiga tahap.', 'Dua berkas Excel berisi lebih dari 47.000 baris data pemakaman dicocokkan manual dengan VLOOKUP dan COUNTIF. Prosesnya lambat, rawan double-claim, dan tidak punya jejak yang bisa ditelusuri.', 'Mesin audit tiga tahap: exact match, pencocokan tahun berbeda, lalu fuzzy matching berbasis Levenshtein dengan penjaga agar satu baris cabang tidak pernah dipakai dua kali. Impor dan audit dijalankan lewat queue, dilengkapi RBAC tiga peran dan 59 test otomatis.', 'Audit 47.000 baris selesai dalam 19–21 detik, 88,5% baris pusat memiliki pasangan pasti, dan nol baris cabang terpakai ganda.', 'Backend Developer', array['Laravel 13', 'PHP 8.3', 'MySQL 8', 'Tailwind CSS', 'Chart.js', 'PHPUnit']::text[], 'https://github.com/Rayshan10/SiAdit', null, 2026, true, true, 0),
  ('logitrack', 'LogiTrack — Monitoring Distribusi Barang', 'Sistem monitoring distribusi berbasis QR Code dengan metode SAW untuk menentukan prioritas pengiriman. Proyek tugas akhir.', 'Pencatatan status distribusi masih manual sehingga posisi barang tidak terlacak dan prioritas pengiriman ditentukan tanpa dasar yang terukur.', 'QR Code sebagai identitas unik tiap barang, riwayat status otomatis, dashboard KPI, dan implementasi Simple Additive Weighting (urgensi 40%, lama penyimpanan 35%, keterlambatan 25%) untuk merangking prioritas. Impor dataset massal dan ekspor laporan PDF.', 'Seluruh perpindahan barang tercatat real-time, prioritas distribusi dihitung konsisten dari tiga kriteria, dan laporan siap cetak dihasilkan otomatis.', 'Full-Stack Developer', array['Laravel 12', 'PHP 8.2', 'MySQL', 'Bootstrap 5', 'Chart.js', 'Simple QrCode', 'DomPDF']::text[], 'https://github.com/Rayshan10/LogiTrack', null, 2026, true, true, 1),
  ('inventra', 'Inventra — Manajemen Stok', 'Aplikasi manajemen stok web dan mobile dalam satu monorepo, terhubung lewat REST API.', 'Toko buku dan fotokopi mencatat stok di buku manual, sehingga selisih barang baru diketahui setelah stok habis.', 'Monorepo berisi web React + Vite, API Node.js/Express, dan aplikasi Flutter. Mencatat barang masuk/keluar, notifikasi real-time, dan sinkronisasi data lewat REST API.', 'Pemilik toko bisa memantau stok dari web maupun ponsel dengan satu sumber data, tanpa pencatatan ganda.', 'Full-Stack Developer', array['React', 'Vite', 'Node.js', 'Express.js', 'Flutter', 'REST API']::text[], 'https://github.com/Rayshan10/Inventra', null, 2025, true, true, 2),
  ('snapbooth', 'SnapBooth — Self Photobooth', 'Aplikasi photobooth untuk event: foto, filter, cetak otomatis, softfile QR, GIF, dan panel admin.', 'Operator photobooth event harus mengurus pengambilan foto, pencetakan, dan distribusi softfile secara manual di tengah antrean pengunjung.', 'Aplikasi kiosk berbasis React + Vite dengan alur mandiri: pilih frame, ambil foto, filter, cetak, lalu unduh softfile lewat QR. Panel admin mengatur voucher, statistik, dan status printer. Cloudflare Tunnel memberi akses dari perangkat seluler.', 'Pengunjung menyelesaikan seluruh alur tanpa operator, dan penyelenggara memantau pemakaian voucher serta kondisi printer dari satu dashboard.', 'Full-Stack Developer', array['React', 'Vite', 'JavaScript', 'Cloudflare Tunnel']::text[], 'https://github.com/Rayshan10/SnapBooth', null, 2026, true, true, 3),
  ('sellora', 'Sellora — Manajemen Penjualan', 'Sistem penjualan web dan mobile dengan autentikasi JWT, CRUD, filter tanggal, dan dashboard statistik.', 'Pencatatan penjualan tersebar dan sulit diringkas menjadi laporan harian yang bisa dipercaya.', 'Backend Node.js/Express + MongoDB dengan JWT, aplikasi Flutter untuk kasir, serta dashboard statistik dan filter tanggal untuk pemilik usaha.', 'Data penjualan terpusat, laporan bisa difilter per tanggal, dan akses dibatasi per pengguna melalui JWT.', 'Full-Stack Developer', array['Flutter', 'Node.js', 'Express.js', 'MongoDB', 'JWT']::text[], 'https://github.com/Rayshan10/Sellora', null, 2025, false, true, 4),
  ('yummy', 'Yummy — Reservasi Meja Restoran', 'Aplikasi reservasi meja berbasis CodeIgniter 4 dengan dashboard admin untuk mengelola seluruh reservasi.', 'Reservasi restoran dicatat lewat pesan pribadi sehingga jadwal bentrok dan kapasitas meja sulit dipantau.', 'Form reservasi terstruktur dengan validasi jadwal, plus dashboard admin untuk melihat, mengubah, dan membatalkan reservasi.', 'Reservasi tercatat rapi dan bentrok jadwal bisa dicegah sebelum tamu datang.', 'Web Developer', array['CodeIgniter 4', 'PHP', 'MySQL']::text[], 'https://github.com/Rayshan10/Yummy', null, 2026, false, true, 5),
  ('bandungeats', 'BandungEats — Resep Makanan Khas Bandung', 'Sistem informasi resep makanan khas Bandung berbasis web dengan pengelolaan konten di sisi admin.', 'Resep makanan khas Bandung tersebar di banyak sumber dan tidak terdokumentasi dalam satu tempat.', 'Katalog resep dengan pencarian, kategori, dan panel admin untuk menambah serta memperbarui data resep.', 'Resep terkumpul dalam satu katalog yang mudah dicari dan diperbarui.', 'Web Developer', array['Laravel 12', 'Blade', 'MySQL']::text[], 'https://github.com/Rayshan10/BandungEats', null, 2026, false, true, 6),
  ('hydrodash', 'HydroDash — Monitoring Kualitas Air', 'Pemantauan kualitas dan kuantitas air hidroponik secara real-time dari perangkat IoT.', 'Kondisi air hidroponik berubah cepat dan pengecekan manual tidak cukup untuk mencegah kerusakan tanaman.', 'Perangkat ESP32 mengirim pembacaan sensor ke endpoint web, lalu data ditampilkan sebagai metrik dan grafik waktu nyata.', 'Kondisi air bisa dipantau dari jarak jauh dan masalah terdeteksi sebelum berdampak pada tanaman.', 'Full-Stack Developer', array['PHP', 'ESP32', 'IoT', 'Realtime']::text[], 'https://github.com/Rayshan10/HydroDash', null, 2026, false, true, 7)
on conflict (slug) do nothing;

-- Pengalaman
do $$
begin
  if not exists (select 1 from public.experiences) then
    insert into public.experiences (company, role, employment_type, location, start_date, end_date, description, highlights, tech, sort_order) values
      ('Dinas Cipta Karya, Bina Konstruksi dan Tata Ruang Kota Bandung', 'Backend Developer (Magang)', 'Magang', 'Bandung, Indonesia', '2026-04-01'::date, '2026-06-30'::date, 'Mengembangkan backend SiAdit, sistem informasi untuk sinkronisasi data pemakaman TPU Pandu.', array['Merancang autentikasi dan RBAC untuk tiga peran: admin, kepala TPU, dan kepala UPTD.', 'Membangun mesin pencocokan dan klasifikasi otomatis untuk 47.000+ baris data dengan waktu audit 19–21 detik.', 'Menutup pekerjaan dengan 59 test otomatis, termasuk regresi untuk tanggal nol dan double-claim.']::text[], array['Laravel 13', 'PHP 8.3', 'MySQL', 'PHPUnit']::text[], 0),
      ('HIMATIF Universitas Logistik dan Bisnis Internasional', 'Ketua Himpunan', 'Organisasi', 'Bandung, Indonesia', '2025-05-01'::date, '2026-06-30'::date, 'Memimpin 47 pengurus dalam 6 departemen selama periode kepengurusan 2025/2026.', array['Menginisiasi 21 program kerja dan 6 agenda kerja, termasuk pembaruan sistem kaderisasi.', 'Membangun forum diskusi dan penyaluran aspirasi mahasiswa.', 'Menjalin kolaborasi dengan himpunan di dalam dan luar kampus.']::text[], array['Leadership', 'Project Management', 'Public Relations']::text[], 1)
    ;
  end if;
end $$;

-- Keahlian
do $$
begin
  if not exists (select 1 from public.skills) then
    insert into public.skills (name, category, sort_order) values
      ('JavaScript', 'Bahasa', 0),
      ('TypeScript', 'Bahasa', 1),
      ('PHP', 'Bahasa', 2),
      ('Python', 'Bahasa', 3),
      ('Dart', 'Bahasa', 4),
      ('Java', 'Bahasa', 5),
      ('C++', 'Bahasa', 6),
      ('React.js', 'Frontend', 7),
      ('Next.js', 'Frontend', 8),
      ('Vite', 'Frontend', 9),
      ('Tailwind CSS', 'Frontend', 10),
      ('Flutter', 'Frontend', 11),
      ('Laravel', 'Backend', 12),
      ('Node.js', 'Backend', 13),
      ('Express.js', 'Backend', 14),
      ('CodeIgniter 4', 'Backend', 15),
      ('REST API', 'Backend', 16),
      ('GraphQL', 'Backend', 17),
      ('MySQL', 'Database', 18),
      ('PostgreSQL', 'Database', 19),
      ('MongoDB', 'Database', 20),
      ('Firebase', 'Database', 21),
      ('SQLite', 'Database', 22),
      ('Docker', 'DevOps & Infra', 23),
      ('Nginx', 'DevOps & Infra', 24),
      ('Linux', 'DevOps & Infra', 25),
      ('Cloudflare', 'DevOps & Infra', 26),
      ('Vercel', 'DevOps & Infra', 27),
      ('Git', 'Tools', 28),
      ('GitHub', 'Tools', 29),
      ('Postman', 'Tools', 30),
      ('VS Code', 'Tools', 31),
      ('Android Studio', 'Tools', 32),
      ('n8n', 'Tools', 33)
    ;
  end if;
end $$;

-- Sertifikasi
do $$
begin
  if not exists (select 1 from public.certifications) then
    insert into public.certifications (name, issuer, issued_at, credential_url, sort_order) values
      ('Teknisi Muda Jaringan Komputer', 'BNSP', '2026-10-01'::date, null, 0),
      ('AI Agent for Programming', 'Hacktiv8 Indonesia', '2026-07-01'::date, null, 1),
      ('BC400 — Introduction to the ABAP Workbench', 'SAP University Partnership Program', '2025-07-01'::date, null, 2),
      ('SAP01 — SAP Overview', 'SAP University Partnership Program', '2024-01-01'::date, null, 3)
    ;
  end if;
end $$;
