# Master Prompts untuk Generate Website (PROMPT.md)
## Website HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

Gunakan berkas ini untuk memandu AI coding agent (Antigravity, Cursor, Claude Code, Codex, Windsurf) membangun website HMSI Universitas Dinamika Surabaya. Pastikan seluruh file blueprint (`PRD.md`, `DESIGN.md`, `SPEC.md`, `ARCHITECTURE.md`, `AGENTS.md`) sudah diletakkan di root folder proyek sebelum menjalankan prompt.

---

## Opsi A: One-Shot Master Prompt (Bangun V1 Lengkap Sekaligus)

Salin dan tempel prompt di bawah ini ke coding agent kamu:

```text
Baca secara berurutan file AGENTS.md, DESIGN.md, ARCHITECTURE.md, SPEC.md, dan PRD.md di root proyek ini sebelum menulis kode apa pun.

Bangun website resmi HIMA S1 Sistem Informasi Universitas Dinamika Surabaya (HMSI Undika) Fase 1 (data statis melalui Repository Pattern yang siap dimigrasi ke database pada Fase 2) menggunakan:
- Next.js (App Router, TypeScript strict)
- Tailwind CSS v4
- shadcn/ui (terkustomisasi penuh ke gaya Neo-Brutalist Editorial di DESIGN.md)
- GSAP 3 + ScrollTrigger + @gsap/react + Lenis Smooth Scroll
- Zod untuk validasi data
- @phosphor-icons/react untuk ikon

Aturan kunci yang wajib dipenuhi tanpa kompromi:
1. Palet warna terkunci: Putih Susu (#F7F6F2) sebagai primary background, Biru Taut (#1D4ED8) sebagai secondary/brand accent, Charcoal Ink (#191A23) untuk teks, garis tepi 2px, hard bottom shadow 5px, dan kartu gelap, serta Warm Linen (#EAE8E1) untuk banner aspirasi. Jangan gunakan gradasi ungu-biru, bayangan blur generik, atau warna acak di luar DESIGN.md.
2. Tipografi: Space Grotesk (heading & highlight label) + Plus Jakarta Sans (body) melalui next/font/google.
3. Konten baku: Masukkan teks Visi dan 5 poin Misi lengkap beserta Contoh Program dari PRD.md secara utuh tanpa dipotong (Workshop soft/hard skill, kolaborasi alumni & komunitas Aliria, Open Recruitment Angkatan 25 & 26 + diskusi ide lomba Ristek, Google Forms aspirasi kuartalan, dan edukasi implementasi QRIS UMKM).
4. Bagan Kepengurusan lengkap: Ketua, Wakil Ketua, BPH (Sekretaris 1, Sekretaris 2, Bendahara 1, Bendahara 2), PSDM, Ristek, Humas, Kewirausahaan, dan Medkominfo. Gunakan placeholder jujur terstruktur di src/data/divisions.ts tanpa nama atau statistik fiktif.
5. Dokumen Publik: Sediakan direktori dengan pencarian dan filter yang menonjolkan dokumen Rekrutmen Kepengurusan HIMA 2027 (sertakan berkas PDF placeholder valid di public/docs/ agar tombol unduh benar-benar bekerja).
6. Media Sosial: Cantumkan Instagram resmi di footer melalui array socialLinks.
7. Koreografi Animasi GSAP (wajib berjalan nyata dan bersih):
   - Lenis smooth scroll tersinkronisasi dengan gsap.ticker dan ScrollTrigger.
   - Hero entering stagger + layered parallax scroll pada ilustrasi vektor line-art 2-warna (#191A23 + #1D4ED8).
   - Strip divisi horizontal marquee halus (maksimal 1 marquee di halaman, pause on hover).
   - Visi & Misi entering reveal + shadcn Accordion bergaya neo-brutalist (aktif warna Biru Taut).
   - Bagan Kepengurusan menggunakan Pinned Horizontal Scroll (start: "top top", pin: true, scrub: 1, invalidateOnRefresh: true) khusus desktop (>= 768px) via gsap.matchMedia(), dan otomatis berubah menjadi Tabs + daftar vertikal rapi di mobile (< 768px), lengkap dengan tombol navigasi cepat per divisi dan Dialog detail anggota.
   - Entering animation on scroll (transform & opacity saja) untuk kartu Program Kerja 2x2, Banner Wadah Aspirasi, dan baris Dokumen Publik.
   - Seluruh animasi diisolasi di Client Islands ('use client'), memakai gsap.context() / useGSAP() cleanup, dilarang memakai window.addEventListener('scroll'), dan wajib mematuhi prefers-reduced-motion: reduce.
8. Kualitas & Anti-Slop: Nol em-dash di seluruh teks, nol CTA generik ("Learn more"), seluruh kontrol interaktif wajib berfungsi (tidak ada tombol mati), sediakan Loading/Empty/Error states, dan pastikan mobile 375px bebas horizontal overflow.

Setelah selesai membangun, jalankan seluruh Delivery Gate di AGENTS.md (tsc --noEmit, npm run build, verifikasi klik semua kontrol, dan cek responsive) lalu laporkan hasilnya.
```

---

## Opsi B: Phased Prompts (Jika Ingin Membangun Bertahap & Lebih Terkontrol)

### Tahap 1: Setup Proyek, Design Tokens, Skema Zod & Data Statis
```text
Baca AGENTS.md, ARCHITECTURE.md, SPEC.md, dan DESIGN.md.
Lakukan inisialisasi fondasi proyek Next.js (App Router, TypeScript strict, Tailwind v4) dengan:
1. Instalasi dependensi: gsap, @gsap/react, lenis, zod, @phosphor-icons/react, serta inisialisasi shadcn/ui (button, accordion, dialog, sheet, tabs, badge, input, separator, skeleton).
2. Konfigurasi font Space Grotesk dan Plus Jakarta Sans di src/app/layout.tsx serta seluruh CSS variables dan utility neo-brutalist di src/app/globals.css sesuai DESIGN.md (Putih Susu #F7F6F2, Biru Taut #1D4ED8, Charcoal Ink #191A23, Warm Linen #EAE8E1).
3. Kustomisasi komponen shadcn/ui di src/components/ui/ agar memakai border 2px solid #191A23, radius konsisten, dan bayangan solid bawah 5px tanpa tampilan default.
4. Buat kontrak Zod di src/lib/schemas/organization.ts, data statis V1 lengkap di src/data/ (mengikuti 100% isi PRD.md), dan implementasi Repository Pattern di src/lib/repositories/.
5. Jalankan npx tsc --noEmit untuk memastikan fondasi bebas galat.
```

### Tahap 2: Ilustrasi Line-Art & Seluruh Seksi Antarmuka
```text
Baca DESIGN.md, SPEC.md, dan PRD.md.
Bangun seluruh komponen UI dan seksi halaman utama (src/app/page.tsx tetap Server Component yang membaca data dari repository):
1. Buat komponen ilustrasi SVG line-art dua warna (#191A23 dan #1D4ED8) di src/components/illustrations/ untuk Hero (terpisah dalam 3 grup layer agar siap parallax), 4 kartu kelompok divisi, dan banner Wadah Aspirasi.
2. Bangun Navbar satu baris + mobile Sheet drawer, Hero split section, Strip 6 Divisi, seksi Visi & Misi (kartu Visi Biru Taut + Accordion 5 Misi lengkap dengan Contoh Program), seksi Bagan Kepengurusan (7 kelompok: Inti, BPH 4 jabatan, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo + Dialog detail anggota), seksi Program Kerja (filter divisi + kartu 2x2 selang-seling terang/gelap + Dialog detail), Banner Wadah Aspirasi Mahasiswa, Direktori Dokumen Publik (pencarian, filter, sorotan Rekrutmen Kepengurusan HIMA 2027 + blok gelap 3 kolom), dan Footer dengan tautan Instagram.
3. Pastikan setiap seksi memiliki state Empty, Loading skeleton, dan Error fallback, tanpa em-dash dan tanpa tombol mati.
```

### Tahap 3: Koreografi Animasi GSAP ScrollTrigger & Lenis Smooth Scroll
```text
Baca bagian Animasi di DESIGN.md, SPEC.md, dan AGENTS.md.
Implementasikan seluruh lapisan animasi di src/components/motion/ secara terisolasi ('use client'):
1. Buat src/lib/gsap.ts untuk registrasi ScrollTrigger satu pintu dan SmoothScrollProvider menggunakan Lenis yang disinkronkan dengan gsap.ticker.
2. Terapkan Hero entering stagger dan layered parallax scroll (khusus desktop via gsap.matchMedia()).
3. Terapkan Pinned Horizontal Scroll (HorizontalPan) pada seksi Bagan Kepengurusan di desktop (>= 768px) dengan start: "top top", pin: true, scrub: 1, invalidateOnRefresh: true, indikator progres horizontal, dan tombol lompat cepat antar divisi. Pastikan pada layar < 768px pin mati total dan beralih ke Tabs + daftar vertikal.
4. Terapkan entering animation on scroll (transform & opacity saja) pada Visi & Misi, Program Kerja, Banner Aspirasi, dan Dokumen Publik.
5. Pastikan seluruh animasi memiliki cleanup gsap.context() / useGSAP() dan nonaktif bersih saat prefers-reduced-motion: reduce.
```

### Tahap 4: QA, Delivery Gate & Verifikasi Akhir
```text
Jalankan audit penuh sesuai Delivery Gate pada AGENTS.md:
1. Jalankan npx tsc --noEmit dan npm run build.
2. Pindai seluruh direktori src/ untuk memastikan nol em-dash, nol teks "Learn more", nol angka statistik fiktif, dan nol window.addEventListener("scroll").
3. Periksa responsivitas mobile (375px) dan desktop (1440px), kontras tombol WCAG AA, navigasi keyboard (Tab, Enter, Escape), serta jalankan aplikasi dan uji setiap tombol, filter, pencarian, accordion, dialog, dan unduhan PDF.
4. Laporkan ringkasan PASS/FAIL secara objektif.
```

---

## Opsi C: Prompt Lanjutan untuk Fase 2 (Migrasi Database & Panel Admin Editable)

Gunakan prompt ini nanti saat HMSI siap mengaktifkan database dan fitur edit bagan kepengurusan:

```text
Baca ARCHITECTURE.md bagian 4 dan 5 serta SPEC.md.
Lakukan migrasi dari StaticDataRepository (V1) ke database relasional (V2) menggunakan Drizzle ORM + [MySQL / PostgreSQL Supabase]:
1. Buat skema tabel periods, divisions, members, work_programs, public_documents, dan admin_users sesuai ARCHITECTURE.md beserta skrip seed dari data src/data/.
2. Implementasikan DrizzleOrganizationRepository yang memenuhi interface IOrganizationRepository tanpa mengubah komponen UI halaman publik.
3. Tukar ekspor aktif di src/lib/repositories/index.ts dan tambahkan revalidateTag pada setiap mutasi.
4. Bangun panel admin terproteksi di /admin untuk mengelola periode kepengurusan, CRUD anggota per divisi (Ketua, Wakil Ketua, Sekretaris 1-2, Bendahara 1-2, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo), CRUD program kerja, dan unggah dokumen publik PDF.
```
