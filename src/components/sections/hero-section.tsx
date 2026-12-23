import { ArrowRight, FileText } from "@phosphor-icons/react/dist/ssr";
import { HeroParallax } from "@/components/motion/hero-parallax";
import { HeroIllustration } from "@/components/illustrations/hero-illustration";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface HeroSectionProps {
  organizationName: string;
  universityName: string;
  periodLabel: string;
}

export function HeroSection({
  organizationName,
  universityName,
  periodLabel,
}: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden py-10 md:py-16 lg:py-20 min-h-[calc(100dvh-76px)] flex items-center"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12">
        <HeroParallax className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6 flex flex-col items-start">
            <div data-hero-enter className="flex flex-wrap items-center gap-2">
              <Badge variant="blue">{organizationName}</Badge>
              <Badge variant="warm">{periodLabel}</Badge>
            </div>

            <h1
              data-hero-enter
              className="mt-5 font-display text-[2.25rem] md:text-[clamp(2.5rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#191A23]"
            >
              Membangun mahasiswa SI yang adaptif dan berdampak.
            </h1>

            <p
              data-hero-enter
              className="mt-5 max-w-[54ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]"
            >
              Pusat informasi resmi {organizationName} {universityName}:
              pengembangan kompetensi, aspirasi kuartalan, dan kolaborasi
              teknologi untuk masyarakat.
            </p>

            <div
              data-hero-enter
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button asChild variant="brutal-dark" size="lg">
                <a href="#program-kerja">
                  Lihat Program Kerja
                  <ArrowRight className="h-5 w-5" weight="bold" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="brutal-outline" size="lg">
                <a href="#dokumen">
                  <FileText className="h-5 w-5" weight="bold" aria-hidden="true" />
                  Dokumen Rekrutmen 2027
                </a>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6" data-hero-enter>
            <HeroIllustration />
          </div>
        </HeroParallax>
      </div>
    </section>
  );
}
