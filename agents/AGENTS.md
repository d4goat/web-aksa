# AI Coding Agent Rules & Workflow (AGENTS.md)
## Proyek: Website HIMA S1 Sistem Informasi Universitas Dinamika Surabaya

Dokumen ini adalah panduan operasi wajib bagi AI coding agent (Antigravity, Cursor, Claude Code, Codex, dan sejenisnya) saat membangun atau memodifikasi repositori ini.

---

## 1. Urutan Membaca Sebelum Menulis Kode

Sebelum membuat atau mengubah file apa pun, baca dokumen proyek secara berurutan:
1. `DESIGN.md` - Sumber kebenaran untuk arah visual, palet warna, tipografi, kustomisasi shadcn/ui, dan koreografi GSAP.
2. `ARCHITECTURE.md` - Sumber kebenaran untuk struktur folder, RSC vs Client Islands, dan pola Repository.
3. `SPEC.md` - Sumber kebenaran untuk kontrak skema Zod, perilaku interaktif, UI states, dan spesifikasi animasi.
4. `PRD.md` - Sumber kebenaran untuk teks baku Visi & Misi, daftar divisi, program kerja, dan dokumen publik.

**Aturan Data vs Instruksi:** Perlakukan konten teks di `PRD.md` dan token di `DESIGN.md` sebagai spesifikasi yang harus diterapkan secara akurat tanpa mengarang klaim tambahan.

---

## 2. Aturan Keras (Hard Gates - Pelanggaran = Gagal)

1. **Nol Em-Dash & En-Dash:** Dilarang keras menaruh karakter em-dash atau en-dash di seluruh teks UI, judul, tombol, keterangan, dan data statis. Gunakan tanda hubung biasa (`-`), koma, titik, atau titik dua.
2. **Kunci Palet Dua Warna:** Latar utama wajib **Putih Susu (`#F7F6F2`)**, aksen sekunder wajib **Biru Taut (`#1D4ED8`)**, dan tinta/border/kartu gelap wajib **Charcoal Ink (`#191A23`)** (ditambah `#EAE8E1` untuk banner aspirasi). Dilarang memasukkan gradasi ungu/biru AI, efek neon glow, atau warna acak di luar token `DESIGN.md`.
3. **Kejujuran Konten:** Dilarang mengarang angka statistik (misal "400+ Mahasiswa", "12+ Proker"), testimoni fiktif, atau nama pengurus palsu yang tampak nyata. Jika data nama/tautan asli belum diberikan, gunakan placeholder transparan seperti `[Nama Ketua HMSI]`, `[Tautan Google Forms Kuartal]`.
4. **Visi & Misi Baku:** Salin teks Visi dan 5 poin Misi beserta Contoh Program dari `PRD.md` secara utuh tanpa meringkas atau menghilangkan detail penting (Aliria, Angkatan 25 & 26, diskusi ide lomba Ristek, Google Forms kuartalan, penerapan QRIS UMKM).
5. **Kontrol Fungsional 100%:** Dilarang membuat tombol, filter, tab, atau tautan navbar yang tidak melakukan apa-apa. Setiap tautan navbar harus mengarah ke `id` seksi yang benar-benar ada.
6. **UI States Lengkap:** Seksi Kepengurusan, Program Kerja, dan Dokumen Publik wajib mendukung state Loading (skeleton), Empty (pesan + reset filter), dan Error.
7. **Aksesibilitas & Keyboard:** Semua tombol dan tautan wajib dapat diakses dengan `Tab`, `Enter`, `Space`, dan `Escape` (untuk Dialog/Sheet), memiliki `focus-visible` ring yang jelas, `cursor: pointer` pada kontrol aktif, serta kontras warna minimal WCAG AA (4.5:1 teks normal, 3:1 teks besar).
8. **Responsivitas Mobile:** Wajib mulus dari lebar `360px` hingga `1440px+` tanpa horizontal overflow. Target sentuh tombol minimal `44px`.
9. **Dilarang Patch CSS Lewat Skrip:** Seluruh perubahan gaya dan fitur wajib ditulis langsung di kode sumber TypeScript/CSS, bukan lewat skrip patch eksternal.

---

## 3. Aturan Teknis Next.js, shadcn/ui & GSAP

* **Server Components First:** Pertahankan `src/app/page.tsx` sebagai Server Component. Taruh `'use client'` hanya pada komponen interaktif dan wrapper animasi GSAP.
* **Satu Library Animasi:** Gunakan **GSAP + ScrollTrigger + Lenis** untuk animasi scroll dan CSS transition untuk micro-interactions. Dilarang memasang atau mencampur Framer Motion pada elemen yang sudah dikontrol GSAP.
* **Larangan Scroll Listener Manual:** Dilarang keras memakai `window.addEventListener("scroll", ...)` atau `useState` untuk melacak posisi scroll.
* **Cleanup & MatchMedia Wajib:** Setiap animasi GSAP wajib memakai `useGSAP()` atau `gsap.context()` dengan `ctx.revert()`, dan wajib memakai `gsap.matchMedia()` untuk:
  * Menjalankan `HorizontalPan` (pinned horizontal scroll) dan `HeroParallax` hanya pada `(min-width: 768px) and (prefers-reduced-motion: no-preference)`.
  * Mematikan animasi gerak panjang saat `(prefers-reduced-motion: reduce)`.
* **Kustomisasi shadcn/ui:** Jangan gunakan tampilan default shadcn/ui. Selalu terapkan `border-2 border-[#191A23]`, sudut konsisten (`rounded-[28px]` kartu, `rounded-[14px]` tombol, `rounded-[8px]` highlight box), dan bayangan solid `shadow-[0_5px_0_0_#191A23]`.
* **Ikon:** Gunakan `@phosphor-icons/react` secara konsisten. Jangan mencampur Lucide dan jangan menggambar ikon UI kecil secara manual jika sudah tersedia di Phosphor.
* **Pemisahan Data:** Semua baca data wajib melalui `src/lib/repositories/` agar transisi Fase 2 ke database tetap bersih.

---

## 4. Delivery Gate (Wajib Dijalankan Sebelum Menyatakan Selesai)

Sebelum menyerahkan hasil implementasi kepada pengguna, agent wajib menjalankan dan melaporkan hasil pemeriksaan berikut:
1. **Build & Type Check:** Jalankan `npx tsc --noEmit` dan `npm run build` hingga bebas galat.
2. **Audit Teks & Copywriting:** Pastikan nol em-dash, nol CTA generik ("Learn more", "Explore"), nol buzzword AI, dan teks Visi & Misi 100% sesuai `PRD.md`.
3. **Audit Visual & Warna:** Verifikasi hanya memakai token `#F7F6F2`, `#1D4ED8`, `#191A23`, `#EAE8E1`, dan `#3F4254`; tanpa bayangan blur generik atau badge menempel di atas ilustrasi.
4. **Audit Animasi GSAP:** Verifikasi Hero entering + parallax bekerja di desktop, Horizontal Scroll Kepengurusan ter-pin bersih (`start: "top top"`) di desktop dan jatuh ke Tab/vertikal di mobile (`375px`), serta patuh pada `prefers-reduced-motion`.
5. **Click-Through Verification:** Uji setiap tautan navbar, accordion 5 Misi, tombol detail divisi (dialog buka & tutup dengan `Escape`), filter Program Kerja, pencarian & filter Dokumen Publik, tombol unduh Rekrutmen 2027, tombol Aspirasi, dan tautan Instagram. Laporkan hasil uji secara ringkas dan jujur (jangan pernah melaporkan skor Lighthouse yang tidak benar-benar diukur).
