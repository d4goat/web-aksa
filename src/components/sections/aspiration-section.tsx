import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { AspirationIllustration } from "@/components/illustrations/aspiration-illustration";
import { AspirationAction } from "./aspiration-action";
import type { SocialLink } from "@/lib/schemas/organization";

interface AspirationSectionProps {
  formUrl: string;
  isPlaceholder: boolean;
  scheduleNote: string;
  socialLinks: SocialLink[];
}

export function AspirationSection({
  formUrl,
  isPlaceholder,
  scheduleNote,
  socialLinks,
}: AspirationSectionProps) {
  const instagram = socialLinks.find((item) => item.platform === "instagram");

  return (
    <section id="aspirasi" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12">
        <RevealOnScroll variant="scale">
          <div className="brutal-banner bg-[#EAE8E1] p-7 md:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="brutal-highlight-blue font-display text-xs font-bold uppercase tracking-[0.04em]">
                  Wadah Aspirasi Mahasiswa
                </span>

                <h2 className="mt-4 font-display text-[1.5rem] md:text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#191A23]">
                  Sampaikan masukan mahasiswa S1 Sistem Informasi setiap kuartal.
                </h2>

                <p className="mt-4 max-w-[58ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]">
                  {scheduleNote}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <AspirationAction
                    formUrl={formUrl}
                    isPlaceholder={isPlaceholder}
                    scheduleNote={scheduleNote}
                    instagramUrl={instagram?.url}
                    instagramHandle={instagram?.handle}
                  />
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.03em] text-[#3F4254]">
                    Jadwal: Setiap Kuartal via Google Forms
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <AspirationIllustration />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
