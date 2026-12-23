# Design System & Motion Direction (DESIGN.md)
## Website HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

**Design Read:** *Reading this as: organization landing page for mahasiswa, alumni, dan mitra HIMA S1 Sistem Informasi Universitas Dinamika Surabaya, with a playful neo-brutalist editorial language, leaning toward Tailwind v4 + customized shadcn/ui + GSAP ScrollTrigger.*

**Dials Konfigurasi:**
* `ENERGY: 3` (Bold editorial presence, berkarakter kuat ala referensi neo-brutalist)
* `RHYTHM: 3` (Variasi komposisi antar seksi yang tegas: split hero, ticker divisi, accordion visi misi, grid 2x2 neo-brutalist, pinned horizontal scroll kepengurusan, banner aspirasi, dan blok gelap 3 kolom)
* `MOTION: 3` (Parallax hero, pinned horizontal scroll desktop, entering animation on scroll, dan tactile press physics via GSAP ScrollTrigger + Lenis)
* `DESIGN_VARIANCE: 8` | `MOTION_INTENSITY: 8` | `VISUAL_DENSITY: 4`

---

## 1. Filosofi Visual & Identitas

Desain mengadaptasi struktur dan karakter visual **Neo-Brutalist Editorial**: bidang bersih dengan ruang bernapas lega, garis tepi hitam tegas (`2px`), bayangan bawah solid tanpa blur (`5px`), label judul berblok warna sorot (*highlight box*), ilustrasi vektor *line-art* dua warna, serta permainan kontras antara permukaan terang dan kartu gelap.

### Keputusan Kunci (Aturan Satu Baris per Keputusan)
* **Mengapa Putih Susu + Biru Taut?** Putih Susu (`#F7F6F2`) memberi kehangatan editorial yang nyaman dibaca dibanding putih murni yang menyilaukan, sedangkan Biru Taut (`#1D4ED8`) membawa karakter resmi logo HMSI untuk kepercayaan dan komunikasi.
* **Mengapa Neo-Brutalist dengan Garis Tegas?** Mencerminkan kedisiplinan struktur Sistem Informasi sekaligus energi organisasi mahasiswa yang lugas, bebas dari klise gradasi ungu-biru dan bayangan lembut generik.
* **Mengapa Space Grotesk + Plus Jakarta Sans?** Space Grotesk memberi kepribadian geometris yang kokoh pada judul dan label sorot, sementara Plus Jakarta Sans menjaga keterbacaan paragraf Bahasa Indonesia tetap bersih pada ukuran kecil.
* **Mengapa Tanpa Foto Stok di Kartu Divisi?** Ilustrasi vektor *line-art* hitam-biru menjaga konsistensi artistik di seluruh halaman dan menghindari kesan generik dari foto stok AI sebelum foto dokumentasi resmi pengurus tersedia.

---

## 2. Sistem Warna (Color Consistency Lock)

Seluruh halaman mengunci **Light Mode** sebagai satu-satunya tema aktif pada V1 agar identitas **Putih Susu** terjaga dari atas hingga bawah tanpa pembalikan tema secara acak. Blok gelap (`#191A23`) digunakan secara sengaja sebagai kartu kontras neo-brutalist sesuai referensi.

| Token CSS | Nama Warna | Hex | Penggunaan Ketat | Rasio Kontras Target |
| :--- | :--- | :--- | :--- | :--- |
| `--bg-primary` | Putih Susu | `#F7F6F2` | Latar belakang utama halaman & kartu terang | Basis kanvas |
| `--bg-surface-muted` | Warm Linen | `#EAE8E1` | Latar banner Wadah Aspirasi & permukaan sekunder | Kontras lembut terhadap `#F7F6F2` |
| `--brand-primary` | Biru Taut | `#1D4ED8` | Warna sekunder utama: blok sorot judul, tombol aksi utama, kartu aktif, aksen ilustrasi | `6.7:1` dengan teks `#FFFFFF` (WCAG AA+) |
| `--brand-primary-hover` | Biru Taut Gelap | `#1E40AF` | State hover tombol Biru Taut | `8.5:1` dengan teks `#FFFFFF` |
| `--ink-primary` | Charcoal Ink | `#191A23` | Teks utama, garis tepi kartu `2px`, bayangan solid bawah, latar kartu gelap & blok proker | `16.2:1` di atas `#F7F6F2` |
| `--ink-secondary` | Slate Ink | `#3F4254` | Teks deskripsi, subjudul, metadata dokumen | `9.2:1` di atas `#F7F6F2` |
| `--ink-on-dark` | Putih Susu Terang | `#F7F6F2` | Teks utama di atas permukaan `#191A23` atau `#1D4ED8` | `> 6.5:1` |
| `--border-subtle` | Hairline Border | `#D6D3C9` | Garis pemisah internal pada daftar dokumen atau tabel ringan | Struktural |

**Catatan Palet Logo Tambahan:** Warna Cyan Tumbuh (`#22D3EE`) dan Oranye Dampak (`#FF8A3D`) dari panduan logo HMSI **hanya dipakai di dalam aset logo resmi HMSI** dan tidak digunakan pada tombol, badge, atau latar komponen UI agar disiplin dua warna utama (Putih Susu + Biru Taut) tetap utuh.

---

## 3. Tipografi

Dimuat secara lokal melalui `next/font/google` dengan `display: "swap"`. Dilarang menggunakan `<link>` eksternal dan dilarang menggunakan `Inter`, `Roboto`, `Arial`, `Fraunces`, atau `Instrument Serif`.

| Peran | Font Family | Skala Desktop | Skala Mobile | Weight | Line Height / Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Display Hero (`h1`) | Space Grotesk | `clamp(2.5rem, 4.5vw, 3.75rem)` | `2.25rem` | 700 | `1.08` / `-0.03em` |
| Section Heading (`h2`) | Space Grotesk | `clamp(1.75rem, 2.8vw, 2.25rem)` | `1.5rem` | 700 | `1.15` / `-0.02em` |
| Card Title (`h3`) | Space Grotesk | `1.375rem` - `1.5rem` | `1.25rem` | 600 | `1.2` / `-0.015em` |
| Body Utama | Plus Jakarta Sans | `1rem` (16px) | `0.9375rem` | 400 | `1.6` / `0` (max `65ch`) |
| Label & Nav | Plus Jakarta Sans | `0.9375rem` (15px) | `0.875rem` | 500 | `1.4` / `0` |
| Tag / Metadata | Space Grotesk | `0.8125rem` (13px) | `0.75rem` | 600 | `1.2` / `0.02em` |

**Aturan Salinan (Copywriting):**
* **Larangan Em-Dash Mutlak:** Nol karakter em-dash dan en-dash di seluruh antarmuka. Gunakan koma, titik, titik dua, tanda kurung, atau tanda hubung biasa (`-`).
* **CTA Spesifik:** Dilarang menggunakan "Learn more", "Explore", "Get Started". Gunakan label tindakan konkret: `Lihat Program Kerja`, `Lihat Anggota Divisi`, `Isi Form Aspirasi`, `Unduh PDF`.

---

## 4. Sistem Bentuk, Garis Tepi, dan Elevasi (Shape Consistency Lock)

| Elemen | Border Radius | Border | Shadow / Elevasi |
| :--- | :--- | :--- | :--- |
| Kartu Neo-Brutalist Utama (Divisi, Proker, Accordion) | `28px` (`rounded-[28px]`) | `2px solid #191A23` | `0 5px 0 0 #191A23` |
| Banner Aspirasi & Blok Gelap 3 Kolom | `32px` (`rounded-[32px]`) | `2px solid #191A23` | `0 5px 0 0 #191A23` (banner terang); tanpa shadow pada blok gelap |
| Tombol Aksi (Primary / Secondary / Outline) | `14px` (`rounded-[14px]`) | `2px solid #191A23` (untuk outline/light) | Hover: `-translate-y-0.5`; Active: `translate-y-[2px]` |
| Blok Sorot Judul (Heading Highlight Box) | `8px` (`rounded-[8px]`) | Tidak ada | Tidak ada (`px-3 py-1`) |
| Input / Filter / Search Dokumen | `12px` (`rounded-[12px]`) | `2px solid #191A23` | Focus ring: `2px solid #1D4ED8` dengan `ring-offset-2` |

**Larangan Visual:**
* Dilarang menggunakan bayangan buram besar (`shadow-lg`, `shadow-xl`) pada kartu.
* Dilarang memakai `backdrop-blur` atau efek *glassmorphism* pada kartu atau kontainer gulir (maksimal hanya jika diperlukan untuk overlay dialog modal).
* Dilarang menaruh titik status warna dekoratif di samping tautan navbar atau judul seksi.
* Dilarang memakai penomoran seksi generik bergaya `01 / VISI` sebagai eyebrow di atas setiap judul.

---

## 5. Kustomisasi Komponen shadcn/ui

Komponen shadcn/ui **tidak boleh dipakai dalam tampilan bawaan**. Override token dasar di `src/app/globals.css` dan variasi komponen di `src/components/ui/`:
* `Button`: Varian `brutal-dark` (`bg-[#191A23] text-[#F7F6F2]`), `brutal-blue` (`bg-[#1D4ED8] text-white`), dan `brutal-outline` (`bg-transparent border-2 border-[#191A23] text-[#191A23]`), tinggi minimal `44px`, satu baris tanpa wrap di desktop.
* `Accordion` (untuk 5 Misi): Item berbentuk kartu `rounded-[28px]`, `border-2 border-[#191A23]`, `shadow-[0_5px_0_0_#191A23]`. Saat tertutup berlatar `#EAE8E1` atau `#F7F6F2`, saat terbuka berlatar `#1D4ED8` dengan teks `#FFFFFF` dan ikon plus/minus di lingkaran putih berbingkai hitam.
* `Dialog` / `Sheet` (untuk detail anggota divisi dan pratinjau dokumen): Sudut `24px`, border `2px solid #191A23`, dapat ditutup dengan tombol `Escape` dan memiliki *focus trap*.
* `Tabs` (untuk filter dokumen publik & fallback mobile bagan kepengurusan): Border tegas dengan tab aktif berlatar `#1D4ED8` teks `#FFFFFF`.

---

## 6. Ikon & Ilustrasi Vektor

* **Ikon:** Gunakan `@phosphor-icons/react` (bobot konsisten `regular` atau `bold`, dilarang mencampur dengan Lucide atau ikon generik seperti sparkle/robot). Setiap ikon tombol tanpa teks wajib memakai `aria-label`, dan ikonnya memakai `aria-hidden="true"`.
* **Ilustrasi:** Gunakan ilustrasi SVG *line-art* geometris dua warna (`#191A23` garis outline `2px` dan `#1D4ED8` isian aksen + `#F7F6F2` bidang kosong) yang dibuat khusus sebagai komponen terpisah (`src/components/illustrations/`) untuk:
  1. Hero Illustration (megafon organisasi, cincin orbit, simbol kode & jaringan Sistem Informasi).
  2. 4 Ilustrasi Kartu Kelompok Divisi (Inti & BPH, PSDM, Ristek & Humas, Kewirausahaan & Medkominfo).
  3. Ilustrasi Banner Wadah Aspirasi (balon suara dan orbit geometris).

---

## 7. Koreografi Animasi Scroll (GSAP + ScrollTrigger + Lenis)

Seluruh animasi hanya memanipulasi properti ramah GPU (`transform` dan `opacity`). Dilarang keras memakai `window.addEventListener("scroll")` atau mencampur Framer Motion dengan GSAP pada pohon DOM yang sama.

| Seksi | Pola Animasi GSAP | Trigger & Konfigurasi Inti | Alasan UX (Purpose Test) | Fallback Mobile & Reduced Motion |
| :--- | :--- | :--- | :--- | :--- |
| **Global Scroll** | Lenis Smooth Scroll + GSAP Ticker Sync | `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker.add(...)`, `lagSmoothing(0)` | Memberikan ritme gulir editorial halus ala situs Awwwards | Nonaktif otomatis pada `prefers-reduced-motion: reduce` |
| **1. Hero** | Entering Stagger + Layered Parallax Scrub | Masuk: `y: 28 -> 0`, `opacity: 0 -> 1`, `stagger: 0.08`, `ease: "power3.out"`. Parallax: 3 layer SVG bergerak `yPercent: -8`, `-16`, `-24` saat `start: "top top"`, `end: "bottom top"`, `scrub: 0.8` | Mengarahkan fokus ke identitas HMSI lalu memberi kedalaman saat mulai menggulir | Parallax nonaktif di mobile `< 768px` dan reduced motion |
| **2. Strip Divisi** | Scroll-Aware Subtle Horizontal Marquee | Satu marquee tunggal di seluruh halaman, kecepatan tenang `30s`, jeda otomatis saat `:hover` atau `:focus-within` | Mengenalkan 6 pilar struktur HMSI secara ringkas tanpa membebani ruang vertikal | Statis membungkus rapi (`flex-wrap`) saat reduced motion |
| **3. Visi & Misi** | Entering Stagger + Accordion State Reveal | Blok Visi masuk dari `y: 24, opacity: 0`; 5 item Misi muncul bertahap `stagger: 0.09` pada `start: "top 80%"`, `once: true` | Menjaga ritme baca 1 Visi dan 5 Misi agar terasa runtut dan tidak membanjiri layar | Langsung tampil statis tanpa transisi saat reduced motion |
| **4. Bagan Kepengurusan** | **Pinned Horizontal Scroll (`HorizontalPan`)** | Desktop (`min-width: 768px` via `gsap.matchMedia()`): `trigger: wrap`, `start: "top top"`, `end: () => "+=" + scrollDistance`, `pin: true`, `scrub: 1`, `invalidateOnRefresh: true`. Menyusuri kartu Inti, BPH, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo | Memungkinkan penjelajahan hierarki organisasi secara berurutan tanpa membuat halaman sangat panjang ke bawah | Mobile `< 768px` & reduced motion: pin mati total, berubah menjadi Tab Filter + tumpukan kartu vertikal rapi |
| **5. Ringkasan Divisi (2x2) & Proker** | Directional Entering Animation | Kartu muncul berpasangan `y: 36 -> 0`, `opacity: 0 -> 1`, `duration: 0.65`, `ease: "power2.out"`, `start: "top 82%"`, `once: true` | Memberi umpan balik progres saat pengguna menelusuri bidang kerja dan program unggulan | Langsung tampil statis saat reduced motion |
| **6. Banner Aspirasi** | Scale & Elevation Entering | `y: 24 -> 0`, `scale: 0.98 -> 1`, `opacity: 0 -> 1`, `start: "top 85%"`, `once: true` | Menarik perhatian pada kanal aspirasi kuartalan mahasiswa | Langsung tampil statis saat reduced motion |
| **7. Dokumen Publik** | Crisp Row Stagger Reveal | Baris dokumen masuk `y: 16 -> 0`, `opacity: 0 -> 1`, `stagger: 0.06`, `start: "top 85%"`, `once: true` | Mempermudah pemindaian cepat dokumen transparansi seperti Rekrutmen 2027 | Langsung tampil statis saat reduced motion |

---

## 8. Ritme Tata Letak & Breakpoint

* Kontainer maksimum: `max-w-[1280px] mx-auto px-5 md:px-8 lg:px-12`.
* Jarak antar seksi: `py-16 md:py-24` agar ruang putih susu bekerja secara struktural.
* Tinggi Hero: `min-h-[calc(100dvh-76px)]` (dilarang `h-screen` agar tidak melompat di browser mobile).
* Navbar: Tinggi tetap `76px` di desktop, satu baris penuh, berubah menjadi drawer/sheet yang dapat diakses keyboard pada `< 1024px`.
* Anti-Repetition Check: Setiap seksi memakai pola komposisi berbeda (1: Split Hero, 2: Single-Row Strip, 3: Visi Highlight + Accordion Misi, 4: Pinned Horizontal Scroll Kepengurusan, 5: 2x2 Neo-Brutalist Cards Proker/Divisi, 6: Full-Width Warm Banner Aspirasi, 7: Dark 3-Column Feature Block + Minimal Document Directory, 8: Structured Footer).
