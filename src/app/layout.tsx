import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HMSI Undika | HIMA S1 Sistem Informasi Universitas Dinamika Surabaya",
  description:
    "Website resmi Himpunan Mahasiswa S1 Sistem Informasi (HMSI) Universitas Dinamika Surabaya. Informasi visi misi, struktur kepengurusan, program kerja, aspirasi mahasiswa, dan dokumen publik.",
  openGraph: {
    title: "HMSI Undika | HIMA S1 Sistem Informasi Universitas Dinamika Surabaya",
    description:
      "Pusat informasi resmi HIMA S1 Sistem Informasi Universitas Dinamika Surabaya: kepengurusan, program kerja, wadah aspirasi kuartalan, dan dokumen rekrutmen.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F2] text-[#191A23] antialiased selection:bg-[#1D4ED8] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
