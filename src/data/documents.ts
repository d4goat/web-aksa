import type { PublicDocument } from "@/lib/schemas/organization";

export const documentsData: PublicDocument[] = [
  {
    id: "doc-rekrutmen-2027",
    title: "Rekrutmen Kepengurusan HIMA 2027",
    category: "rekrutmen",
    year: 2027,
    description:
      "Dokumen panduan resmi alur pendaftaran, syarat calon pengurus, pembagian divisi (BPH, PSDM, Ristek, Humas, Kewirausahaan, Medkominfo), dan jadwal seleksi kepengurusan HMSI periode 2027.",
    fileUrl: "/docs/rekrutmen-kepengurusan-hima-2027.pdf",
    fileFormat: "PDF",
    fileSizeLabel: "Template PDF V1",
    publishedDate: "2026-12-23",
    isFeatured: true,
    isPlaceholderFile: true,
  },
  {
    id: "doc-struktur-bph-divisi",
    title: "Ringkasan Tugas Pokok BPH & 5 Divisi HMSI",
    category: "organisasi",
    year: 2026,
    description:
      "Acuan uraian tanggung jawab Pimpinan Inti, BPH (Sekretaris 1-2 dan Bendahara 1-2), serta 5 divisi operasional sebagai referensi mahasiswa dan calon pengurus.",
    fileUrl: "/docs/ringkasan-tugas-bph-dan-divisi-hmsi.pdf",
    fileFormat: "PDF",
    fileSizeLabel: "Template PDF V1",
    publishedDate: "2026-12-23",
    isFeatured: false,
    isPlaceholderFile: true,
  },
  {
    id: "doc-alur-aspirasi-kuartal",
    title: "Mekanisme Wadah Aspirasi Kuartalan Mahasiswa SI",
    category: "transparansi",
    year: 2026,
    description:
      "Dokumen penjelasan mekanisme penjaringan aspirasi melalui Google Forms tiap kuartal serta alur penyampaian dan tindak lanjut kepada pihak terkait.",
    fileUrl: "/docs/mekanisme-aspirasi-kuartalan-hmsi.pdf",
    fileFormat: "PDF",
    fileSizeLabel: "Template PDF V1",
    publishedDate: "2026-12-23",
    isFeatured: false,
    isPlaceholderFile: true,
  },
];
