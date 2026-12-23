# Functional & Technical Specification (SPEC.md)
## Website HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

**Stack Wajib:** Next.js (App Router, TypeScript strict), Tailwind CSS v4, shadcn/ui (terkustomisasi), GSAP 3 + ScrollTrigger + `@gsap/react`, Lenis, Zod, `@phosphor-icons/react`.

---

## 1. Peta Halaman & Seksi (Information Architecture)

Pada V1, arsitektur menggunakan satu halaman utama terstruktur (`/`) dengan tautan jangkar nyata (`#visi-misi`, `#kepengurusan`, `#program-kerja`, `#aspirasi`, `#dokumen`) serta halaman pendukung opsional yang hanya boleh ditautkan jika benar-benar diimplementasikan.

**Aturan Navigasi Ketat:** Tidak boleh ada tautan di Navbar atau Footer yang mengarah ke `#` kosong atau rute yang belum dibuat.

| Urutan | ID Jangkar | Nama Seksi | Fungsi Utama |
| :--- | :--- | :--- | :--- |
| 0 | `header` | Navbar | Identitas `HMSI Undika`, 4 tautan jangkar (`Visi Misi`, `Kepengurusan`, `Program Kerja`, `Dokumen`), 1 tombol `Aspirasi` (`href="#aspirasi"`), menu drawer mobile |
| 1 | `#beranda` | Hero Section | Judul utama HMSI, deskripsi ringkas peran organisasi, CTA `Lihat Program Kerja` (`href="#program-kerja"`), ilustrasi line-art berlapis parallax |
| 2 | - | Strip Divisi | Pita penanda 6 pilar kepengurusan (`BPH`, `PSDM`, `RISTEK`, `HUMAS`, `KEWIRAUSAHAAN`, `MEDKOMINFO`) |
| 3 | `#visi-misi` | Visi & Misi | Blok sorot Visi (Biru Taut) + Accordion Neo-Brutalist 5 Misi lengkap dengan Contoh Program masing-masing |
| 4 | `#kepengurusan` | Bagan Kepengurusan | Penjelajahan struktur lengkap (Ketua, Wakil Ketua, Sekretaris 1 & 2, Bendahara 1 & 2, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo) dengan Pinned Horizontal Scroll di desktop + Dialog detail pengurus |
| 5 | `#program-kerja` | Program Kerja | Grid kartu 2x2 neo-brutalist + filter kategori divisi untuk program kerja unggulan (Workshop & Aliria, Oprec Angkatan 25 & 26, Klinik Lomba Ristek, QRIS UMKM, dll.) |
| 6 | `#aspirasi` | Wadah Aspirasi Mahasiswa | Banner Warm Linen (`#EAE8E1`) berisi jadwal kuartalan dan tombol eksternal `Isi Form Aspirasi` menuju Google Forms resmi |
| 7 | `#dokumen` | Dokumen Publik | Direktori transparansi dokumen dengan filter kategori & pencarian cepat, menonjolkan **Rekrutmen Kepengurusan HIMA 2027** beserta aksi Unduh PDF dan Pratinjau metadata |
| 8 | `footer` | Footer | Identitas HIMA S1 Sistem Informasi Universitas Dinamika Surabaya, tautan jangkar aktif, dan tautan resmi Instagram |

---

## 2. Kontrak Skema Data (TypeScript + Zod)

Seluruh data V1 divalidasi dengan Zod di `src/lib/schemas/organization.ts`. Skema ini dirancang 1:1 dengan tabel database pada Fase 2.

```ts
import { z } from "zod";

export const DivisionCodeSchema = z.enum([
  "INTI",
  "BPH",
  "PSDM",
  "RISTEK",
  "HUMAS",
  "KEWIRAUSAHAAN",
  "MEDKOMINFO",
]);

export const MemberSchema = z.object({
  id: z.string(),
  fullName: z.string().min(1), // V1: placeholder eksplisit seperti "[Nama Ketua HMSI]" jika data final belum masuk
  roleTitle: z.string().min(1), // Misal: "Ketua Himpunan", "Sekretaris 1", "Bendahara 2", "Kepala Divisi"
  divisionCode: DivisionCodeSchema,
  cohort: z.string().optional(), // Misal: "Angkatan 2024"
  orderIndex: z.number().int().nonnegative(),
  photoUrl: z.string().url().optional(), // Opsional; jika kosong tampilkan avatar inisial geometris
  isPlaceholder: z.boolean().default(false),
});

export const DivisionSchema = z.object({
  id: z.string(),
  code: DivisionCodeSchema,
  name: z.string().min(1),
  shortName: z.string().min(1),
  summary: z.string().min(1),
  focusAreas: z.array(z.string()).min(1),
  themeVariant: z.enum(["light", "dark", "blue"]),
  orderIndex: z.number().int().nonnegative(),
  members: z.array(MemberSchema),
});

export const MissionItemSchema = z.object({
  id: z.string(),
  number: z.number().int().min(1).max(5),
  title: z.string().min(1),
  statement: z.string().min(1),
  exampleProgramTitle: z.string().min(1),
  exampleProgramDetail: z.string().min(1),
  relatedDivisions: z.array(DivisionCodeSchema),
});

export const WorkProgramSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  divisionCode: DivisionCodeSchema,
  missionNumber: z.number().int().min(1).max(5),
  summary: z.string().min(1),
  targetAudience: z.string().min(1), // Misal: "Mahasiswa SI Angkatan 25 & 26", "UMKM Sekitar"
  scheduleLabel: z.string().min(1), // Misal: "Kuartal 2 2026" atau "[Jadwal Menyusul]"
  status: z.enum(["terjadwal", "berlangsung", "selesai"]),
  highlightVariant: z.enum(["light", "dark"]),
  partners: z.array(z.string()).optional(), // Misal: ["Aliria", "Alumni SI"]
});

export const PublicDocumentSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  category: z.enum(["rekrutmen", "organisasi", "transparansi"]),
  year: z.number().int(),
  description: z.string().min(1),
  fileUrl: z.string().min(1), // Misal: "/docs/rekrutmen-kepengurusan-hima-2027.pdf"
  fileFormat: z.literal("PDF"),
  fileSizeLabel: z.string().min(1), // Misal: "[Ukuran Berkas]" atau "1.4 MB"
  publishedDate: z.string().min(1), // ISO date atau "[Tanggal Rilis]"
  isFeatured: z.boolean().default(false),
  isPlaceholderFile: z.boolean().default(false),
});

export const SocialLinkSchema = z.object({
  platform: z.enum(["instagram", "linkedin", "youtube", "email"]),
  label: z.string().min(1),
  handle: z.string().min(1),
  url: z.string().url(),
});

export const OrganizationPeriodSchema = z.object({
  id: z.string(),
  periodLabel: z.string().min(1), // Misal: "Periode 2026/2027"
  organizationName: z.string().min(1),
  universityName: z.string().min(1),
  vision: z.string().min(1),
  missions: z.array(MissionItemSchema).length(5),
  aspirationFormUrl: z.string().url(),
  aspirationScheduleNote: z.string().min(1),
  socialLinks: z.array(SocialLinkSchema).min(1),
});
```

---

## 3. Spesifikasi Detail Per Komponen & Perilaku Interaktif

### 3.1 Navbar (`src/components/layout/navbar.tsx`)
* **Desktop (`>= 1024px`):** Tinggi `76px`, satu baris penuh, berlatar Putih Susu (`#F7F6F2`) dengan garis bawah `1.5px solid #191A23` saat digulir.
* **Kiri:** Logo geometris HMSI + teks `HMSI Undika`.
* **Tengah:** 4 tautan jangkar (`#visi-misi`, `#kepengurusan`, `#program-kerja`, `#dokumen`) dengan highlight garis bawah Biru Taut saat aktif.
* **Kanan:** Tombol `Aspirasi` (`brutal-outline`, `href="#aspirasi"`).
* **Mobile (`< 1024px`):** Tombol menu dengan `aria-label="Buka menu navigasi"` membuka shadcn `Sheet` dari sisi kanan; setiap klik tautan otomatis menutup drawer dan menggulir halus ke target.

### 3.2 Hero Section (`src/components/sections/hero-section.tsx`)
* **Kolom Kiri:**
  * `h1`: "Membangun mahasiswa SI yang adaptif dan berdampak." (maksimal 2-3 baris bersih, langsung terlihat dalam viewport awal tanpa gulir).
  * Subteks singkat (maksimal 20 kata) mengenai peran HIMA S1 Sistem Informasi Universitas Dinamika Surabaya.
  * 1 CTA Primer: `Lihat Program Kerja` (`brutal-dark`, `href="#program-kerja"`) dan 1 CTA Sekunder opsional: `Dokumen Rekrutmen 2027` (`brutal-outline`, `href="#dokumen"`). Tidak ada duplikasi intent CTA.
* **Kolom Kanan:** Komponen ilustrasi `HeroIllustration` (SVG line-art 3 layer `data-parallax-speed="0.08 | 0.16 | 0.24"`).

### 3.3 Visi & Misi (`src/components/sections/vision-mission-section.tsx`)
* Header seksi memakai highlight box Biru Taut `Visi & Misi`.
* **Kartu Visi:** Blok solid `#1D4ED8` dengan border `2px solid #191A23`, bayangan solid `0 5px 0 0 #191A23`, menampilkan teks Visi baku secara utuh dalam teks `#FFFFFF`.
* **Accordion 5 Misi:** Memakai shadcn `Accordion` (`type="single"`, `collapsible`, default item 1 terbuka).
  * Setiap header item menampilkan nomor urut (`01` hingga `05`) dan ringkasan fokus misi.
  * Isi accordion menampilkan **pernyataan Misi lengkap** dan blok sorot **Contoh Program** (termasuk kolaborasi Aliria, Oprec Angkatan 25 & 26, diskusi ide lomba Ristek, Google Forms kuartalan, dan penerapan QRIS UMKM).

### 3.4 Bagan Kepengurusan (`src/components/sections/org-structure-section.tsx`)
* Memuat keseluruhan 7 kelompok data berurutan:
  1. **Pimpinan Inti:** Ketua Himpunan, Wakil Ketua Himpunan.
  2. **BPH:** Sekretaris 1, Sekretaris 2, Bendahara 1, Bendahara 2.
  3. **PSDM** (Pengembangan Sumber Daya Mahasiswa).
  4. **Ristek** (Riset & Teknologi).
  5. **Humas** (Hubungan Masyarakat).
  6. **Kewirausahaan**.
  7. **Medkominfo** (Media, Komunikasi, dan Informasi).
* **Mode Desktop (`>= 768px`):**
  * Pembungkus `HorizontalPan` dengan GSAP ScrollTrigger (`start: "top top"`, `pin: true`, `scrub: 1`).
  * Tersedia indikator progres horizontal tipis berwarna Biru Taut dan tombol lompat cepat per divisi agar pengguna keyboard dan pembaca cepat tidak terjebak gulir panjang.
  * Setiap kartu divisi memiliki tombol `Lihat Detail Pengurus` yang membuka shadcn `Dialog` berisi susunan jabatan lengkap divisi tersebut dan fokus kerjanya.
* **Mode Mobile (`< 768px`) & `prefers-reduced-motion`:**
  * Pin dimatikan otomatis oleh `gsap.matchMedia()`.
  * Menampilkan shadcn `Tabs` horizontal scrollable untuk memilih divisi + kartu vertikal responsif.

### 3.5 Program Kerja (`src/components/sections/programs-section.tsx`)
* Filter ringan per divisi (`Semua`, `PSDM`, `Ristek`, `Humas`, `Kewirausahaan`, `Medkominfo`, `BPH`).
* Grid 2 kolom di desktop (`grid-cols-1 md:grid-cols-2 gap-6`), kartu neo-brutalist berselang-seling varian terang (`#F7F6F2`) dan gelap (`#191A23`) dengan label highlight Biru Taut / Putih Susu.
* Setiap kartu menampilkan: Judul Program, Divisi Pelaksana, Target Peserta (misal Angkatan 25 & 26 atau UMKM), Status (`Terjadwal`, `Berlangsung`, `Selesai`), dan tombol `Detail Program` (membuka Dialog rincian tanpa tautan mati).

### 3.6 Wadah Aspirasi Mahasiswa (`src/components/sections/aspiration-section.tsx`)
* Kartu penuh berlatar `#EAE8E1`, border `2px solid #191A23`, bayangan solid `0 5px 0 0 #191A23`.
* Menjelaskan jadwal kuartalan penampungan dan tindak lanjut aspirasi mahasiswa S1 Sistem Informasi.
* Tombol `Isi Form Aspirasi` (`brutal-blue`) mengarah ke tautan Google Forms (`target="_blank" rel="noopener noreferrer"`). Jika masih berupa URL placeholder, tampilkan dialog konfirmasi ramah yang menjelaskan bahwa tautan formulir kuartal terbaru sedang diperbarui (tidak pernah menjadi tombol mati).

### 3.7 Dokumen Publik (`src/components/sections/documents-section.tsx`)
* Baris pencarian teks sederhana (`aria-label="Cari dokumen publik"`, label terlihat di atas input) + filter kategori (`Semua`, `Rekrutmen`, `Organisasi`, `Transparansi`).
* **Dokumen Sorotan Utama:** `Rekrutmen Kepengurusan HIMA 2027` dengan penanda status resmi, tanggal rilis, ukuran berkas, dan tombol `Unduh PDF` (jika berkas PDF belum diunggah di V1, arahkan ke berkas PDF template placeholder nyata di `/public/docs/rekrutmen-kepengurusan-hima-2027.pdf` atau tampilkan dialog info dengan status "Segera Tersedia" yang jujur).
* **Blok Sorotan Gelap 3 Kolom (`#191A23`):** Ringkasan 3 pilar aksi cepat (Workshop & Aliria, Edukasi QRIS UMKM, Rekrutmen HIMA 2027) dengan garis pemisah vertikal tipis dan tautan nyata ke bagian/dialog terkait.

### 3.8 Footer (`src/components/layout/footer.tsx`)
* Identitas organisasi: HIMA S1 Sistem Informasi Universitas Dinamika Surabaya.
* Tautan jangkar yang cocok 100% dengan seksi yang ada.
* Tautan resmi **Instagram** (ikon `@phosphor-icons/react` `InstagramLogo` + handle resmi/placeholder jelas).

---

## 4. State Antarmuka Wajib (UI States Resilience)

Setiap seksi berbasis koleksi data (`Bagan Kepengurusan`, `Program Kerja`, `Dokumen Publik`) wajib memiliki 3 state nyata:
1. **Loading State:** Komponen `Skeleton` berbentuk kartu neo-brutalist (`border-2 border-[#191A23]/20 rounded-[28px]`) untuk persiapan transisi asinkron di Fase 2.
2. **Empty State:** Tampilan informatif saat filter/pencarian tidak menemukan kecocokan (misal: "Belum ada program kerja untuk divisi ini" + tombol `Reset Filter`).
3. **Error State:** Fallback komponen saat data gagal divalidasi atau gagal dimuat dari repository, dengan tombol `Muat Ulang`.

---

## 5. Spesifikasi Teknis Animasi GSAP & Cleanup

* **Pendaftaran Plugin:** Daftarkan `ScrollTrigger` satu kali di modul utilitas `src/lib/gsap.ts`.
* **Isolasi Client Component:** Setiap efek GSAP dibungkus dalam komponen leaf `'use client'` memakai `useGSAP()` (dari `@gsap/react`) atau `useEffect` dengan `const ctx = gsap.context(() => { ... }, containerRef); return () => ctx.revert();`.
* **Media Query & A11y Wajib:**
  ```ts
  const mm = gsap.matchMedia();
  mm.add(
    {
      isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions!;
      if (reduceMotion) return;
      if (isDesktop) {
        // Aktifkan pinned horizontal scroll & parallax hero
      }
    }
  );
  ```
* **Resize Safety:** Gunakan fungsi dinamis pada `end: () => "+=" + (track.scrollWidth - window.innerWidth)` serta `invalidateOnRefresh: true` agar jarak horizontal scroll tetap akurat saat layar diubah ukurannya.

---

## 6. Kriteria Penerimaan (Acceptance Criteria)

1. `npm run build` dan `tsc --noEmit` lulus tanpa galat atau peringatan TypeScript.
2. Seluruh 7 kelompok kepengurusan (Inti, BPH 4 jabatan, dan 5 Divisi) dapat diakses penuh di desktop (horizontal scroll) dan mobile (tab/vertikal).
3. Seluruh teks Visi dan 5 poin Misi + Contoh Program sesuai kata demi kata dengan brief pengguna.
4. Tidak ada em-dash, tidak ada CTA generik ("Learn more"), tidak ada tombol mati, dan tidak ada overflow horizontal pada lebar 375px.
5. `prefers-reduced-motion: reduce` menonaktifkan seluruh pin, parallax, marquee, dan animasi masuk.
