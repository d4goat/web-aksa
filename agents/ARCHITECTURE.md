# System & Software Architecture (ARCHITECTURE.md)
## Website HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

Dokumen ini mendefinisikan struktur kode, batasan Server vs Client Component, pola pemisahan data (Repository Pattern) agar migrasi dari **V1 (Static Data)** ke **V2 (Database + Editable Org Chart)** berlangsung tanpa menulis ulang antarmuka pengguna.

---

## 1. Gambaran Arsitektur Tingkat Tinggi

```
[ Browser / Client ]
   |
   |--> RSC Payload (HTML + Static Data sudah dirender di Server)
   |--> Client Islands ('use client'): LenisProvider, GSAP Motion Wrappers, Dialogs, Filter Controls
   |
[ Next.js App Router (Server Components) ]
   |
   |--> Data Access / Repository Layer (src/lib/repositories/)
   |       |
   |       +---> V1 Active Adapter: StaticDataRepository (src/data/*.ts + validasi Zod)
   |       +---> V2 Plug-in Adapter: DrizzleDbRepository (MySQL / PostgreSQL)
   |
[ Storage Layer ]
   |-- V1: File TypeScript lokal + /public/docs/*.pdf
   |-- V2: MySQL atau PostgreSQL (Supabase/Neon/VPS) + Object Storage (S3/R2)
```

---

## 2. Struktur Direktori Proyek

```text
hmsi-undika-web/
├── public/
│   ├── docs/
│   │   └── rekrutmen-kepengurusan-hima-2027.pdf
│   └── images/
│       └── logo-hmsi-placeholder.svg
├── src/
│   ├── app/
│   │   ├── layout.tsx                  # Font (Space Grotesk & Plus Jakarta Sans), Metadata, LenisProvider
│   │   ├── globals.css                 # Tailwind v4 + CSS tokens Putih Susu, Biru Taut, Charcoal Ink
│   │   ├── page.tsx                    # Server Component utama (mengambil data lewat Repository)
│   │   └── loading.tsx                 # Skeleton loading global
│   ├── components/
│   │   ├── ui/                         # Komponen shadcn/ui terkustomisasi neo-brutalist
│   │   ├── layout/
│   │   │   ├── navbar.tsx              # Header satu baris + mobile drawer
│   │   │   └── footer.tsx              # Footer identitas + Instagram
│   │   ├── motion/                     # Client Islands khusus GSAP & Lenis
│   │   │   ├── smooth-scroll-provider.tsx
│   │   │   ├── reveal-on-scroll.tsx
│   │   │   ├── hero-parallax.tsx
│   │   │   └── horizontal-pan.tsx
│   │   ├── illustrations/              # Ilustrasi vektor line-art 2-warna (#191A23 + #1D4ED8)
│   │   │   ├── hero-illustration.tsx
│   │   │   ├── division-illustrations.tsx
│   │   │   └── aspiration-illustration.tsx
│   │   └── sections/                   # Seksi halaman (Server Component default, Client leaf untuk interaksi)
│   │       ├── hero-section.tsx
│   │       ├── division-strip.tsx
│   │       ├── vision-mission-section.tsx
│   │       ├── org-structure-section.tsx
│   │       ├── programs-section.tsx
│   │       ├── aspiration-section.tsx
│   │       └── documents-section.tsx
│   ├── data/                           # Sumber data statis V1 (mudah diedit satu pintu)
│   │   ├── organization.ts             # Visi, Misi (5 poin + contoh program), Aspirasi, Instagram
│   │   ├── divisions.ts                # Inti (Ketua, Wakil), BPH (Sek 1-2, Bend 1-2), 5 Divisi
│   │   ├── programs.ts                 # Daftar Program Kerja
│   │   └── documents.ts                # Daftar Dokumen Publik (termasuk Rekrutmen 2027)
│   └── lib/
│       ├── gsap.ts                     # Registrasi plugin GSAP & ScrollTrigger satu pintu
│       ├── utils.ts                    # Utilitas cn()
│       ├── schemas/
│       │   └── organization.ts         # Kontrak Zod & TypeScript types
│       └── repositories/
│           ├── types.ts                # Interface IOrganizationRepository
│           ├── static-repository.ts    # Implementasi V1 (membaca & memvalidasi src/data/*)
│           └── index.ts                # Factory export (cukup ganti 1 baris saat migrasi V2)
├── PRD.md
├── DESIGN.md
├── SPEC.md
├── ARCHITECTURE.md
├── AGENTS.md
└── PROMPT.md
```

---

## 3. Batasan Server Components vs Client Islands

Untuk menjaga ukuran bundel JavaScript tetap rendah dan skor Core Web Vitals optimal:
* **Server Components (Default):** `src/app/page.tsx`, pembacaan data dari `repository`, kerangka tata letak seksi, teks Visi, dan metadata SEO.
* **Client Components (`'use client'` - Leaf Only):**
  * `SmoothScrollProvider`: Menginisialisasi Lenis + sinkronisasi `gsap.ticker` satu kali di root layout.
  * `HeroParallax`, `RevealOnScroll`, `HorizontalPan`: Mengelola lifecycle `gsap.context()` dan `gsap.matchMedia()`.
  * `OrgStructureInteractive`, `ProgramsFilterGrid`, `DocumentsDirectory`, `VisionMissionAccordion`: Mengelola state UI lokal (tab, filter, pencarian, dialog, accordion).
* **Larangan:** Jangan pernah menaruh `'use client'` di `src/app/page.tsx` atau `src/app/layout.tsx`.

---

## 4. Pola Repository untuk Migrasi V1 ke V2 Tanpa Tulis Ulang UI

Antarmuka `IOrganizationRepository` (`src/lib/repositories/types.ts`):

```ts
export interface IOrganizationRepository {
  getActivePeriod(): Promise<OrganizationPeriod>;
  getDivisionsWithMembers(periodId?: string): Promise<Division[]>;
  getWorkPrograms(periodId?: string): Promise<WorkProgram[]>;
  getPublicDocuments(): Promise<PublicDocument[]>;
}
```

* **Pada V1:** `src/lib/repositories/index.ts` mengekspor `staticOrganizationRepository` yang mem-parsing berkas di `src/data/` menggunakan skema Zod sehingga setiap kesalahan struktur data langsung terdeteksi saat build.
* **Pada V2:** Cukup membuat `drizzleOrganizationRepository` yang mengimplementasikan interface identik dan menukar ekspor di `src/lib/repositories/index.ts` beserta penambahan cache revalidation (`revalidateTag("org-structure")`) pada Server Actions.

---

## 5. Rancangan Skema Database Relasional (Fase 2 - Editable Org Chart)

Skema berikut kompatibel dengan **MySQL 8+** maupun **PostgreSQL (Supabase/Neon)** menggunakan **Drizzle ORM** atau **Prisma**:

### Entitas & Relasi Utama
1. **`periods`** (Mendukung arsip kepengurusan lintas tahun, misal 2026/2027, 2027/2028)
   * `id` (PK, UUID/VARCHAR)
   * `label` (VARCHAR, misal `"2026/2027"`)
   * `is_active` (BOOLEAN, default `false`)
   * `vision_text` (TEXT)
   * `aspiration_form_url` (VARCHAR)
   * `created_at`, `updated_at` (TIMESTAMP)

2. **`divisions`**
   * `id` (PK)
   * `period_id` (FK -> `periods.id`, ON DELETE CASCADE)
   * `code` (ENUM: `INTI`, `BPH`, `PSDM`, `RISTEK`, `HUMAS`, `KEWIRAUSAHAAN`, `MEDKOMINFO`)
   * `name` (VARCHAR)
   * `summary` (TEXT)
   * `focus_areas_json` (JSON)
   * `theme_variant` (ENUM: `light`, `dark`, `blue`)
   * `order_index` (INT)

3. **`members`** (Bagan Kepengurusan Editable)
   * `id` (PK)
   * `division_id` (FK -> `divisions.id`, ON DELETE CASCADE)
   * `full_name` (VARCHAR)
   * `role_title` (VARCHAR: Ketua, Wakil Ketua, Sekretaris 1, Sekretaris 2, Bendahara 1, Bendahara 2, Kepala Divisi, Staf)
   * `cohort` (VARCHAR, opsional)
   * `photo_url` (VARCHAR, nullable)
   * `parent_member_id` (FK -> `members.id`, nullable, untuk dukungan tampilan hierarki/pohon jika diaktifkan)
   * `order_index` (INT)

4. **`work_programs`**
   * `id` (PK)
   * `period_id` (FK -> `periods.id`)
   * `division_id` (FK -> `divisions.id`)
   * `mission_number` (TINYINT 1..5)
   * `title`, `summary`, `target_audience`, `schedule_label`
   * `status` (ENUM: `terjadwal`, `berlangsung`, `selesai`)
   * `partners_json` (JSON)

5. **`public_documents`**
   * `id` (PK)
   * `title` (VARCHAR)
   * `category` (ENUM: `rekrutmen`, `organisasi`, `transparansi`)
   * `year` (INT)
   * `description` (TEXT)
   * `file_url` (VARCHAR)
   * `file_size_label` (VARCHAR)
   * `published_date` (DATE)
   * `is_featured` (BOOLEAN)

6. **`admin_users`** (Otentikasi Panel Admin V2)
   * `id` (PK), `email` (UNIQUE), `password_hash`, `role` (`SUPER_ADMIN`, `BPH_EDITOR`, `MEDKOM_EDITOR`), `created_at`.

### Rute Admin Fase 2 (Direncanakan)
* `/admin/login` : Autentikasi berbasis sesi aman (Auth.js / Lucia / Supabase Auth).
* `/admin/kepengurusan` : CRUD periode, tambah/edit/hapus anggota, serta ubah urutan (`order_index`) via drag-and-drop atau tombol naik/turun.
* `/admin/program-kerja` : CRUD program kerja dan pembaruan status pelaksanaan.
* `/admin/dokumen` : Unggah PDF dokumen publik dan toggle status sorotan.

---

## 6. Strategi Performa, Keamanan & Deployment

* **Rendering Strategy V1:** Static Site Generation (SSG) otomatis dari Next.js App Router sehingga TTFB sangat cepat dan biaya hosting minimal (Vercel / Cloudflare / VPS).
* **Rendering Strategy V2:** Incremental Static Regeneration (ISR) dengan `revalidateTag` on-demand setiap kali admin mengubah data kepengurusan.
* **Manajemen Z-Index Terdokumentasi:**
  * `z-0`: Konten dasar dan ilustrasi.
  * `z-10`: Elemen sticky/pinned GSAP.
  * `z-30`: Navbar utama.
  * `z-40`: Backdrop overlay.
  * `z-50`: Dialog modal & mobile Sheet drawer.
* **Keamanan Fase 2:** Validasi input server-side memakai skema Zod yang sama, proteksi CSRF pada Server Actions, serta batas tipe file (`.pdf` saja, maksimal 10MB) pada unggahan Dokumen Publik.
