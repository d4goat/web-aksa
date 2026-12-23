import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { ProgramsFilterGrid } from "./programs-filter-grid";
import type { WorkProgram } from "@/lib/schemas/organization";

interface ProgramsSectionProps {
  programs: WorkProgram[];
  hasError?: boolean;
}

export function ProgramsSection({
  programs,
  hasError = false,
}: ProgramsSectionProps) {
  return (
    <section id="program-kerja" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <h2 className="font-display text-[1.5rem] md:text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">
              <span className="brutal-highlight-blue">Program Kerja</span>
            </h2>
            <p className="max-w-[56ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]">
              Rangkaian inisiatif terstruktur dari tiap divisi, mulai dari
              workshop kolaborasi Aliria, Open Recruitment Angkatan 25 &amp; 26,
              diskusi lomba Ristek, hingga penerapan QRIS UMKM.
            </p>
          </div>
        </RevealOnScroll>

        <ProgramsFilterGrid programs={programs} hasError={hasError} />
      </div>
    </section>
  );
}
