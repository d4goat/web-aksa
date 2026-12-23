import Image from "next/image";
import { InstagramLogo, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import type { SocialLink } from "@/lib/schemas/organization";

interface FooterProps {
  organizationName: string;
  universityName: string;
  periodLabel: string;
  socialLinks: SocialLink[];
}

const footerAnchors = [
  { href: "#beranda", label: "Beranda" },
  { href: "#visi-misi", label: "Visi Misi" },
  { href: "#kepengurusan", label: "Kepengurusan" },
  { href: "#program-kerja", label: "Program Kerja" },
  { href: "#aspirasi", label: "Aspirasi" },
  { href: "#dokumen", label: "Dokumen" },
];

export function Footer({
  organizationName,
  universityName,
  periodLabel,
  socialLinks,
}: FooterProps) {
  return (
    <footer className="mt-12 px-5 pb-8 md:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px] rounded-[32px] border-2 border-[#191A23] bg-[#191A23] px-6 py-10 text-[#F7F6F2] md:px-12 md:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <Image
              src="/images/logo-hmsi-placeholder.svg"
              alt="Logo HMSI Undika"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0"
            />
            <div>
              <p className="font-display text-xl font-bold text-[#F7F6F2]">
                {organizationName}
              </p>
              <p className="mt-1 text-sm text-[#EAE8E1]">
                {universityName} | {periodLabel}
              </p>
            </div>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            {footerAnchors.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#EAE8E1] underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded px-1 py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${social.handle})`}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-[14px] border-2 border-[#F7F6F2] bg-[#1D4ED8] px-4 py-2 font-display text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <InstagramLogo className="h-5 w-5" weight="bold" aria-hidden="true" />
                <span>{social.handle}</span>
                <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-[#EAE8E1]/20 pt-6 flex flex-col gap-2 text-xs text-[#EAE8E1]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Himpunan Mahasiswa S1 Sistem Informasi Universitas Dinamika Surabaya.
          </p>
          <p>
            Arsitektur Fase 1 (Data Terstruktur) siap migrasi basis data Fase 2.
          </p>
        </div>
      </div>
    </footer>
  );
}
