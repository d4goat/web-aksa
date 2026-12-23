import type { WorkProgram } from "@/lib/schemas/organization";

export const programsData: WorkProgram[] = [
  {
    id: "proker-workshop-kolaborasi",
    title: "Workshop Soft Skill & Hard Skill (Kolaborasi Alumni & Aliria)",
    divisionCode: "PSDM",
    missionNumber: 1,
    summary:
      "Rangkaian workshop peningkatan kompetensi soft skill dan hard skill dengan menghadirkan narasumber dari alumni S1 Sistem Informasi, komunitas kolaborator Aliria, serta praktisi industri.",
    targetAudience: "Mahasiswa S1 Sistem Informasi Universitas Dinamika",
    scheduleLabel: "[Jadwal Menyusul]",
    status: "terjadwal",
    highlightVariant: "light",
    partners: ["Alumni SI Undika", "Aliria", "Praktisi Industri"],
  },
  {
    id: "proker-oprec-25-26",
    title: "Open Recruitment Kepanitiaan Angkatan 25 & 26",
    divisionCode: "PSDM",
    missionNumber: 3,
    summary:
      "Penerimaan panitia terbuka bagi warga S1 Sistem Informasi khususnya dua angkatan terbaru (Angkatan 25 dan Angkatan 26) untuk terlibat langsung pada berbagai program kerja HMSI.",
    targetAudience: "Warga SI Angkatan 25 & 26",
    scheduleLabel: "[Jadwal Menyusul]",
    status: "terjadwal",
    highlightVariant: "dark",
  },
  {
    id: "proker-diskusi-ide-lomba",
    title: "Klinik & Diskusi Ide Lomba Warga SI",
    divisionCode: "RISTEK",
    missionNumber: 3,
    summary:
      "Ruang kolaborasi bersama divisi Riset & Teknologi untuk mempertajam gagasan, merancang solusi sistem informasi, dan menyiapkan tim mahasiswa SI yang ingin mengikuti kompetisi.",
    targetAudience: "Mahasiswa S1 Sistem Informasi",
    scheduleLabel: "[Jadwal Berkelanjutan]",
    status: "berlangsung",
    highlightVariant: "dark",
    partners: ["Divisi Ristek", "PSDM"],
  },
  {
    id: "proker-qris-umkm",
    title: "Edukasi & Penerapan Sistem QRIS untuk UMKM",
    divisionCode: "KEWIRAUSAHAAN",
    missionNumber: 5,
    summary:
      "Kegiatan workshop pengabdian masyarakat yang berfokus pada edukasi transaksi digital serta pendampingan penerapan sistem QRIS bagi pelaku UMKM yang belum mengaplikasikannya.",
    targetAudience: "Pelaku UMKM & Masyarakat Mitra",
    scheduleLabel: "[Jadwal Menyusul]",
    status: "terjadwal",
    highlightVariant: "light",
    partners: ["Humas", "Ristek", "Kewirausahaan"],
  },
  {
    id: "proker-aspirasi-kuartal",
    title: "Forum & Google Forms Aspirasi Kuartalan",
    divisionCode: "HUMAS",
    missionNumber: 4,
    summary:
      "Penjaringan masukan mahasiswa melalui Google Forms aspirasi setiap kuartal untuk dirangkum dan disampaikan secara transparan kepada pihak program studi maupun unit kampus terkait.",
    targetAudience: "Seluruh Mahasiswa S1 Sistem Informasi",
    scheduleLabel: "Setiap Kuartal",
    status: "berlangsung",
    highlightVariant: "light",
    partners: ["Pimpinan Inti", "BPH"],
  },
  {
    id: "proker-publikasi-rekrutmen-2027",
    title: "Pusat Informasi & Kampanye Rekrutmen HIMA 2027",
    divisionCode: "MEDKOMINFO",
    missionNumber: 3,
    summary:
      "Publikasi terbuka alur, panduan, dan informasi resmi mengenai Rekrutmen Kepengurusan HIMA 2027 melalui kanal digital dan direktori dokumen publik HMSI Undika.",
    targetAudience: "Calon Fungsionaris HMSI 2027",
    scheduleLabel: "Menjelang Periode 2027",
    status: "terjadwal",
    highlightVariant: "dark",
    partners: ["PSDM", "BPH"],
  },
];
