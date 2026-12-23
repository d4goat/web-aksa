"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

export function HeroParallax({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          isMobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          const enterEls = container.querySelectorAll("[data-hero-enter]");
          if (enterEls.length > 0) {
            gsap.from(enterEls, {
              y: 28,
              opacity: 0,
              duration: 0.72,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
            });
          }

          if (isDesktop) {
            const layers = container.querySelectorAll<HTMLElement>(
              "[data-parallax-layer]"
            );
            layers.forEach((layer) => {
              const speed = Number(layer.dataset.parallaxSpeed ?? "0.12");
              const yPercent = Math.round(speed * -100);
              gsap.to(layer, {
                yPercent,
                ease: "none",
                scrollTrigger: {
                  trigger: container,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.8,
                },
              });
            });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
