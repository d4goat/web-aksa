import type { OrganizationPeriod } from "@/lib/schemas/organization";

export const organizationData: OrganizationPeriod = {
  id: "period-2026-2027",
  periodLabel: "Periode 2026/2027",
  organizationName: "HIMA S1 Sistem Informasi",
  shortName: "HMSI Undika",
  universityName: "Universitas Dinamika Surabaya",
  vision:
    "Membangun mahasiswa yang adaptif dan kompeten melalui pengembangan keterampilan, wawasan, dan pengalaman organisasi untuk menghadapi dunia kerja. Menjadi wadah penampung aspirasi untuk keberlangsungan kehidupan mahasiswa. Mengembangkan kepedulian sosial melalui kegiatan edukasi dan pengenalan teknologi yang bermanfaat bagi masyarakat.",
  missions: [
    {
      id: "misi-1",
      number: 1,
      title: "Pengembangan Kompetensi Soft Skill & Hard Skill",
      statement:
        "Meningkatkan kompetensi dan kesiapan mahasiswa dalam menghadapi dunia kerja melalui pengembangan soft skill dan hard skill, serta perluasan wawasan terhadap perkembangan industri.",
      exampleProgramTitle: "Workshop Soft Skill & Hard Skill",
      exampleProgramDetail: "Workshop tentang soft skill & hard skill.",
      relatedDivisions: ["PSDM", "RISTEK"],
    },
    {
      id: "misi-2",
      number: 2,
      title: "Kolaborasi Mahasiswa, Alumni & Industri",
      statement:
        "Membangun hubungan kolaboratif antara mahasiswa, alumni dan praktisi industri untuk memperluas wawasan serta kesempatan pengembangan karir mahasiswa.",
      exampleProgramTitle: "Kolaborasi Narasumber Workshop & Aliria",
      exampleProgramDetail:
        "Kolaborasi narasumber untuk kegiatan workshop, baik dari alumni, komunitas yang berkolaborasi dengan HMSI (Aliria), pihak industri maupun eksternal.",
      relatedDivisions: ["HUMAS", "PSDM"],
    },
    {
      id: "misi-3",
      number: 3,
      title: "Kaderisasi & Partisipasi Aktif Warga SI",
      statement:
        "Mengembangkan potensi, partisipasi, dan rasa kepemilikan mahasiswa terhadap organisasi melalui kaderisasi serta keterlibatan aktif dalam berbagai kegiatan HIMA S1 Sistem Informasi.",
      exampleProgramTitle: "Open Recruitment Angkatan 25 & 26 + Diskusi Ide Lomba",
      exampleProgramDetail:
        "Open Recruitment kepanitiaan terbuka untuk seluruh warga S1 Sistem Informasi tepatnya 2 angkatan terbaru yakni Angkatan 25 & 26 pada seluruh program kerja atau sebagian besar program kerja. Serta kolaborasi dengan divisi riset teknologi untuk mengembangkan dan mempertajam ide untuk warga SI yang ingin berdiskusi tentang ide lomba.",
      relatedDivisions: ["PSDM", "RISTEK"],
    },
    {
      id: "misi-4",
      number: 4,
      title: "Wadah Aspirasi Mahasiswa yang Responsif",
      statement:
        "Mewujudkan HIMA sebagai wadah aspirasi yang responsif dan transparan dalam menampung serta menindaklanjuti kebutuhan mahasiswa.",
      exampleProgramTitle: "Google Forms Aspirasi Kuartalan",
      exampleProgramDetail:
        "Google Forms aspirasi setiap kuartal dan menyampaikan aspirasi tersebut kepada pihak yang terkait.",
      relatedDivisions: ["INTI", "BPH", "HUMAS"],
    },
    {
      id: "misi-5",
      number: 5,
      title: "Kepedulian Sosial & Implementasi Teknologi",
      statement:
        "Meningkatkan kepedulian sosial dan kebermanfaatan ilmu sistem informasi melalui kegiatan edukasi serta implementasi teknologi yang sesuai dengan kebutuhan masyarakat.",
      exampleProgramTitle: "Workshop Masyarakat & Penerapan QRIS UMKM",
      exampleProgramDetail:
        "Workshop di lingkungan masyarakat. Seperti penerapan sistem QRIS pada UMKM yang belum mengaplikasikan hal tersebut.",
      relatedDivisions: ["HUMAS", "KEWIRAUSAHAAN", "RISTEK"],
    },
  ],
  aspirationFormUrl: "https://forms.gle/hmsi-undika-aspirasi-kuartal",
  aspirationFormIsPlaceholder: true,
  aspirationScheduleNote:
    "Penampungan aspirasi mahasiswa S1 Sistem Informasi dibuka setiap kuartal melalui Google Forms resmi dan hasilnya diteruskan kepada pihak terkait di program studi maupun kampus.",
  socialLinks: [
    {
      platform: "instagram",
      label: "Instagram Resmi HMSI Undika",
      handle: "@hmsi.undika",
      url: "https://www.instagram.com/hmsi.undika/",
      isPlaceholder: true,
    },
  ],
};
