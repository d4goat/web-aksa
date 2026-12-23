# Product Requirements Document (PRD)
## Website Resmi HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

**Versi Dokumen:** 1.0  
**Status:** Siap Implementasi (Fase 1 - Data Statis, Arsitektur Siap Database)  
**Penyusun:** [Nama Tim / Pengurus HMSI Universitas Dinamika]  
**Institusi:** Himpunan Mahasiswa S1 Sistem Informasi (HMSI), Universitas Dinamika Surabaya  

---

## 1. Ringkasan Eksekutif

Website resmi HIMA S1 Sistem Informasi (HMSI) Universitas Dinamika Surabaya dirancang sebagai pusat informasi digital, etalase transparansi organisasi, katalog struktur kepengurusan, serta pintu masuk aspirasi mahasiswa.

Produk dikembangkan dalam dua fase terencana:
1. **Fase 1 (MVP Publik - Data Statis):** Situs web publik berbasis Next.js (TypeScript) dengan komponen shadcn/ui terkustomisasi dan koreografi animasi gulir GSAP ScrollTrigger bergaya editorial neo-brutalist yang tajam, cepat, dan mudah dipelihara. Seluruh data kepengurusan, program kerja, dan dokumen publik bersumber dari lapisan data statis terstruktur.
2. **Fase 2 (Dinamis & Editable via Database):** Menghubungkan lapisan Repository ke database relasional (MySQL/PostgreSQL) beserta panel admin terproteksi agar pengurus dapat mengubah bagan kepengurusan, menambahkan program kerja, dan mengunggah dokumen transparansi tanpa menyentuh kode sumber.

---

## 2. Tujuan Produk & Masalah yang Diselesaikan

| Masalah Saat Ini | Solusi pada Website HMSI |
| :--- | :--- |
| Informasi struktur kepengurusan tersebar di media sosial dan sulit ditelusuri per divisi. | Halaman dan seksi Bagan Kepengurusan interaktif (Inti, BPH, dan 5 Divisi) yang terstruktur dan siap diperbarui setiap periode. |
| Mahasiswa belum memiliki satu kanal terpusat untuk melihat program kerja dan mengakses form aspirasi kuartalan. | Seksi Program Kerja terstruktur dan banner khusus Wadah Aspirasi Mahasiswa yang langsung terhubung ke Google Forms kuartalan. |
| Dokumen penting organisasi (seperti panduan rekrutmen kepengurusan) tenggelam di feed atau grup chat. | Direktori Dokumen Publik khusus transparansi organisasi (termasuk arsip Rekrutmen Kepengurusan HIMA 2027) dengan tombol unduh langsung. |
| Identitas digital himpunan perlu mencerminkan karakter mahasiswa Sistem Informasi yang adaptif dan modern. | Pengalaman visual editorial neo-brutalist berpalet Putih Susu dan Biru Taut dengan animasi scroll GSAP yang terarah dan responsif. |

---

## 3. Target Pengguna

1. **Mahasiswa Aktif S1 Sistem Informasi (khususnya Angkatan 25 & 26):** Mencari informasi open recruitment kepanitiaan, diskusi ide lomba bersama divisi Ristek, jadwal program kerja, dan menyalurkan aspirasi kuartalan.
2. **Calon Fungsionaris HMSI 2027:** Mengunduh dokumen persyaratan, alur, dan jadwal Rekrutmen Kepengurusan HIMA 2027 serta mengenal tugas tiap divisi.
3. **Alumni, Komunitas Mitra (termasuk Aliria), & Praktisi Industri:** Melihat profil resmi HMSI, visi misi, rekam jejak program kolaborasi, dan kanal kontak resmi.
4. **Masyarakat & Pelaku UMKM Mitra:** Memahami program pengabdian masyarakat berbasis teknologi (seperti edukasi implementasi QRIS UMKM).
5. **Pengurus HMSI (Admin pada Fase 2):** Memperbarui susunan pengurus, program kerja, dan dokumen publik secara mandiri.

---

## 4. Konten Inti & Struktur Informasi

### 4.1 Hero & Identitas Organisasi
* Nama resmi: **HIMA S1 Sistem Informasi Universitas Dinamika Surabaya** (singkatan: **HMSI Undika**).
* Navigasi utama satu baris: `Visi Misi`, `Kepengurusan`, `Program Kerja`, `Dokumen`, serta tombol aksi `Aspirasi`.
* Strip orientasi divisi di bawah hero: `BPH`, `PSDM`, `RISTEK`, `HUMAS`, `KEWIRAUSAHAAN`, `MEDKOMINFO`.

### 4.2 Visi & Misi (Konten Baku)

**Visi:**
> Membangun mahasiswa yang adaptif dan kompeten melalui pengembangan keterampilan, wawasan, dan pengalaman organisasi untuk menghadapi dunia kerja. Menjadi wadah penampung aspirasi untuk keberlangsungan kehidupan mahasiswa. Mengembangkan kepedulian sosial melalui kegiatan edukasi dan pengenalan teknologi yang bermanfaat bagi masyarakat.

**Misi & Contoh Program:**
1. **Misi 1:** Meningkatkan kompetensi dan kesiapan mahasiswa dalam menghadapi dunia kerja melalui pengembangan soft skill dan hard skill, serta perluasan wawasan terhadap perkembangan industri.
   * *Contoh Program:* Workshop tentang soft skill & hard skill.
2. **Misi 2:** Membangun hubungan kolaboratif antara mahasiswa, alumni dan praktisi industri untuk memperluas wawasan serta kesempatan pengembangan karir mahasiswa.
   * *Contoh Program:* Kolaborasi narasumber untuk kegiatan workshop, baik dari alumni, komunitas yang berkolaborasi dengan HMSI (Aliria), pihak industri maupun eksternal.
3. **Misi 3:** Mengembangkan potensi, partisipasi, dan rasa kepemilikan mahasiswa terhadap organisasi melalui kaderisasi serta keterlibatan aktif dalam berbagai kegiatan HIMA S1 Sistem Informasi.
   * *Contoh Program:* Open Recruitment kepanitiaan terbuka untuk seluruh warga S1 Sistem Informasi tepatnya 2 angkatan terbaru yakni Angkatan 25 & 26 pada seluruh program kerja atau sebagian besar program kerja. Serta kolaborasi dengan divisi riset teknologi untuk mengembangkan dan mempertajam ide untuk warga SI yang ingin berdiskusi tentang ide lomba.
4. **Misi 4:** Mewujudkan HIMA sebagai wadah aspirasi yang responsif dan transparan dalam menampung serta menindaklanjuti kebutuhan mahasiswa.
   * *Contoh Program:* Google Forms aspirasi setiap kuartal dan menyampaikan aspirasi tersebut kepada pihak yang terkait.
5. **Misi 5:** Meningkatkan kepedulian sosial dan kebermanfaatan ilmu sistem informasi melalui kegiatan edukasi serta implementasi teknologi yang sesuai dengan kebutuhan masyarakat.
   * *Contoh Program:* Workshop di lingkungan masyarakat. Seperti penerapan sistem QRIS pada UMKM yang belum mengaplikasikan hal tersebut.

### 4.3 Bagan Kepengurusan (Statis di V1, Editable di V2)
Struktur hierarki resmi yang wajib direpresentasikan secara utuh:
* **Pimpinan Inti:**
  * Ketua Himpunan
  * Wakil Ketua Himpunan
* **Badan Pengurus Harian (BPH):**
  * Sekretaris 1 & Sekretaris 2
  * Bendahara 1 & Bendahara 2
* **5 Divisi Fungsional:**
  1. **PSDM** (Pengembangan Sumber Daya Mahasiswa)
  2. **Ristek** (Riset & Teknologi)
  3. **Humas** (Hubungan Masyarakat)
  4. **Kewirausahaan**
  5. **Medkominfo** (Media, Komunikasi, dan Informasi)

*Ketentuan Data V1:* Karena nama lengkap dan foto pengurus periode berjalan belum dikunci dalam dokumen ini, implementasi V1 wajib menggunakan struktur data bertipe ketat dengan placeholder jujur (misalnya `[Nama Ketua HMSI]`, `[Angkatan]`) yang mudah diganti di satu berkas data tanpa menyentuh komponen UI.

### 4.4 Program Kerja
Menampilkan daftar program kerja yang akan dijalankan, dikelompokkan berdasarkan divisi penanggung jawab dan keterkaitannya dengan 5 Misi:
* Workshop Soft Skill & Hard Skill (Kolaborasi Alumni, Aliria, Praktisi Industri)
* Open Recruitment Kepanitiaan (Khusus Angkatan 25 & 26)
* Klinik & Diskusi Ide Lomba bersama Divisi Ristek
* Survei & Forum Aspirasi Mahasiswa Kuartalan
* Pengabdian Masyarakat: Edukasi & Implementasi QRIS untuk UMKM
* Slot terstruktur tambahan untuk proker tiap divisi (PSDM, Humas, Kewirausahaan, Medkominfo).

### 4.5 Wadah Aspirasi Mahasiswa
* Banner sorotan tersendiri di halaman utama yang menjelaskan mekanisme pengumpulan aspirasi setiap kuartal.
* Tombol aksi langsung menuju tautan Google Forms aspirasi resmi (`[URL_GOOGLE_FORMS_ASPIRASI]`).

### 4.6 Dokumen Publik (Transparansi HIMA)
* Direktori dokumen publik yang mudah dicari dan difilter per kategori (Rekrutmen, Organisasi, Laporan).
* Dokumen prioritas wajib tersedia pada peluncuran V1: **Rekrutmen Kepengurusan HIMA 2027** (format PDF, metadata tanggal rilis, ukuran berkas, dan tombol unduh/pratinjau).
* Siap menampung dokumen transparansi tambahan (AD/ART, GBHK, Kalender Program Kerja, Ringkasan Tindak Lanjut Aspirasi Kuartalan).

### 4.7 Media Sosial & Footer
* Fase awal menampilkan tautan resmi **Instagram** HMSI Universitas Dinamika Surabaya (`[HANDLE_INSTAGRAM_HMSI]`).
* Struktur data media sosial dirancang berbasis array agar mudah menambahkan kanal lain (LinkedIn, YouTube, TikTok, email resmi) di kemudian hari.

---

## 5. Kebutuhan Pengalaman Interaktif & Animasi Scroll (GSAP)

Animasi adalah bagian inti dari pengalaman produk, bukan hiasan acak. Referensi kualitas gerak mengacu pada situs editorial modern berstandar Awwwards dengan rincian perilaku berikut:

1. **Smooth Scroll Terpadu:** Integrasi Lenis smooth scroll yang tersinkronisasi dengan `gsap.ticker` dan `ScrollTrigger` agar guliran terasa mulus tanpa patah.
2. **Hero Entering & Layered Parallax:** Animasi masuk bertahap (stagger) pada judul, deskripsi, dan CTA saat halaman dimuat, disertai efek parallax berlapis pada elemen ilustrasi line-art Hero saat halaman digulir.
3. **Horizontal Scroll Showcase (Bagan Kepengurusan):** Di layar desktop (`>= 768px`), seksi Bagan Kepengurusan menggunakan pola *pinned horizontal scroll* (`ScrollTrigger` pin + scrub) untuk menyusuri Inti, BPH, hingga 5 Divisi secara sinematik. Di layar mobile (`< 768px`), mekanisme pin dinonaktifkan otomatis dan beralih ke susunan vertikal / tab agar ramah sentuhan.
4. **Entering Animation on Scroll:** Seluruh seksi konten utama (Visi & Misi, kartu 2x2 Divisi, Program Kerja, Banner Aspirasi, dan baris Dokumen Publik) menggunakan animasi masuk berbasis `transform` dan `opacity` saat memasuki viewport.
5. **Tactile Neo-Brutalist Micro-Interactions:** Respons tekan fisik pada tombol dan kartu neo-brutalist (pergeseran posisi dan reduksi bayangan bawah solid saat ditekan).
6. **Aksesibilitas Gerak:** Seluruh animasi GSAP dan Lenis wajib mematuhi `@media (prefers-reduced-motion: reduce)` dengan mematikan parallax, pin, dan gerak panjang secara otomatis.

---

## 6. Ruang Lingkup Fase 1 vs Fase 2

| Fitur | Fase 1 (V1 - Static Ready) | Fase 2 (V2 - Database & CMS) |
| :--- | :--- | :--- |
| Tampilan Publik (Hero, Visi Misi, Kepengurusan, Proker, Aspirasi, Dokumen, Instagram) | Termasuk penuh | Dipertahankan tanpa tulis ulang UI |
| Sumber Data Kepengurusan & Proker | File TypeScript statis (`src/data/`) melalui Repository Layer | Database relasional (MySQL / PostgreSQL via Drizzle ORM atau Prisma) |
| Edit Bagan Kepengurusan (CRUD Periode, Divisi, Anggota) | Skema & kontrak API sudah didefinisikan | Panel Admin `/admin` dengan autentikasi pengurus BPH/Medkominfo |
| Manajemen Dokumen Publik | Berkas PDF di `/public/docs/` + metadata statis | Unggah PDF via Object Storage (S3/R2/Supabase Storage) + CRUD metadata |
| Mode Tampilan | Light Mode konsisten (Putih Susu & Biru Taut) | Tetap Light Mode konsisten sesuai identitas |

---

## 7. Kebutuhan Non-Fungsional

* **Performa (Target Pengukuran Pasca-Build):** LCP < 2.5 detik, INP < 200 ms, CLS < 0.1. Aset Hero dimuat dengan prioritas tinggi tanpa `loading="lazy"`.
* **Responsivitas Mobile:** Bebas *horizontal overflow* di semua ukuran layar (360px hingga 1440px+), target sentuh tombol minimal 44x44 px.
* **Aksesibilitas (WCAG 2.1 AA):** Rasio kontras minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar, navigasi penuh dengan keyboard (`Tab`, `Enter`, `Space`, `Escape`), serta indikator fokus yang jelas.
* **Kejujuran Konten:** Nol data statistik fiktif, nol testimoni fiktif, dan nol karakter em-dash di seluruh teks antarmuka.
* **SEO & Metadata:** Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), Open Graph tags untuk pembagian tautan di WhatsApp/Instagram, dan `lang="id"`.

---

## 8. Kriteria Keberhasilan Peluncuran V1

1. Seluruh 5 poin Misi beserta contoh program tampil utuh dan mudah dibaca di desktop maupun mobile.
2. Pengunjung dapat menelusuri seluruh struktur kepengurusan (Ketua, Wakil Ketua, Sekretaris 1-2, Bendahara 1-2, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo) tanpa hambatan.
3. Dokumen Rekrutmen Kepengurusan 2027 dapat diunduh maksimal dalam 2 klik dari halaman utama.
4. Animasi GSAP (horizontal scroll desktop, parallax hero, entering animation) berjalan mulus pada 60fps tanpa kebocoran memori saat navigasi rute dan mematuhi `prefers-reduced-motion`.
5. Mengganti data kepengurusan cukup dilakukan pada satu folder data statis tanpa mengubah komponen React.
