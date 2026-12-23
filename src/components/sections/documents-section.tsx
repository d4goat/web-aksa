import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { DocumentsDirectory } from "./documents-directory";
import type { PublicDocument } from "@/lib/schemas/organization";

interface DocumentsSectionProps {
  documents: PublicDocument[];
  hasError?: boolean;
}

const quickPillars = [
  {
    title: "Workshop & Aliria",
    description:
      "Pengembangan soft skill & hard skill mahasiswa bersama alumni, komunitas kolaborator Aliria, dan praktisi industri.",
    ctaLabel: "Lihat di Program Kerja",
    href: "#program-kerja",
  },
  {
    title: "Edukasi QRIS UMKM",
    description:
      "Implementasi ilmu sistem informasi melalui workshop masyarakat dan pendampingan sistem QRIS bagi UMKM mitra.",
    ctaLabel: "Lihat Program Sosial",
    href: "#program-kerja",
  },
  {
    title: "Rekrutmen HIMA 2027",
    description:
      "Akses dokumen panduan pendaftaran calon pengurus HMSI 2027 serta pembagian peran tiap divisi secara transparan.",
    ctaLabel: "Akses Dokumen di Bawah",
    href: "#dokumen-list",
  },
];

export function DocumentsSection({
  documents,
  hasError = false,
}: DocumentsSectionProps) {
  return (
    <section id="dokumen" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <h2 className="font-display text-[1.5rem] md:text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">
              <span className="brutal-highlight-blue">Dokumen Publik</span>
            </h2>
            <p className="max-w-[56ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]">
              Direktori transparansi resmi HMSI Undika, menyoroti berkas{" "}
              <strong className="font-semibold text-[#191A23]">
                Rekrutmen Kepengurusan HIMA 2027
              </strong>{" "}
              serta acuan organisasi yang dapat diunduh langsung.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="mt-10">
          <div className="brutal-dark-block p-6 md:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#EAE8E1]/20">
              {quickPillars.map((pillar, index) => (
                <div
                  key={pillar.title}
                  className={
                    index === 0
                      ? "md:pr-8"
                      : index === 1
                        ? "md:px-8"
                        : "md:pl-8"
                  }
                >
                  <h3 className="font-display text-lg font-bold text-[#F7F6F2]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#EAE8E1]">
                    {pillar.description}
                  </p>
                  <a
                    href={pillar.href}
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-display text-sm font-semibold text-[#F7F6F2] underline-offset-4 hover:text-[#1D4ED8] hover:bg-[#F7F6F2] hover:px-3 rounded-[10px] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span>{pillar.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        <DocumentsDirectory documents={documents} hasError={hasError} />
      </div>
    </section>
  );
}
