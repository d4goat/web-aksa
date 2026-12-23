import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { VisionMissionAccordion } from "./vision-mission-accordion";
import type { MissionItem } from "@/lib/schemas/organization";

interface VisionMissionSectionProps {
  vision: string;
  missions: MissionItem[];
}

export function VisionMissionSection({
  vision,
  missions,
}: VisionMissionSectionProps) {
  return (
    <section id="visi-misi" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <h2 className="font-display text-[1.5rem] md:text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">
              <span className="brutal-highlight-blue">Visi &amp; Misi</span>
            </h2>
            <p className="max-w-[54ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]">
              Arah gerak resmi HIMA S1 Sistem Informasi Universitas Dinamika
              Surabaya beserta contoh implementasi program di setiap misi.
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll variant="scale" className="mt-10">
          <div className="brutal-card bg-[#1D4ED8] p-6 md:p-10 text-white">
            <span className="brutal-highlight-light font-display text-xs font-bold uppercase tracking-[0.04em]">
              Visi Organisasi
            </span>
            <p className="mt-4 font-display text-lg md:text-2xl font-semibold leading-[1.45] text-white">
              {vision}
            </p>
          </div>
        </RevealOnScroll>

        <RevealOnScroll variant="stagger" staggerDelay={0.09} className="mt-8">
          <VisionMissionAccordion missions={missions} />
        </RevealOnScroll>
      </div>
    </section>
  );
}
