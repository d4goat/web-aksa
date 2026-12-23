"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, useGSAP } from "@/lib/gsap";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  variant?: "up" | "scale" | "stagger";
  staggerDelay?: number;
  start?: string;
}

export function RevealOnScroll({
  children,
  className,
  variant = "up",
  staggerDelay = 0.08,
  start = "top 84%",
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const container = containerRef.current;
      if (!container) return;

      const mm = gsap.matchMedia();

      mm.add(
        {
          allowMotion: "(prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          if (variant === "stagger") {
            const items = container.querySelectorAll("[data-reveal-item]");
            if (items.length === 0) return;

            gsap.from(items, {
              y: 28,
              opacity: 0,
              duration: 0.65,
              stagger: staggerDelay,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: container,
                start,
                once: true,
              },
            });
            return;
          }

          if (variant === "scale") {
            gsap.from(container, {
              y: 24,
              scale: 0.98,
              opacity: 0,
              duration: 0.65,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: container,
                start,
                once: true,
              },
            });
            return;
          }

          gsap.from(container, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: container,
              start,
              once: true,
            },
          });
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
