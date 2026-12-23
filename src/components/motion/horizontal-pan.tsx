"use client";

import { useRef } from "react";
import { ensureGsapRegistered, gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface HorizontalPanItem {
  id: string;
  label: string;
}

interface HorizontalPanProps {
  items: HorizontalPanItem[];
  header: React.ReactNode;
  children: React.ReactNode;
}

export function HorizontalPan({
  items,
  header,
  children,
}: HorizontalPanProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const scrollTriggerId = "hmsi-org-horizontal-pan";

  useGSAP(
    () => {
      ensureGsapRegistered();
      const wrapper = wrapperRef.current;
      const track = trackRef.current;
      if (!wrapper || !track) return;

      const updateActiveButton = (activeIndex: number) => {
        const buttons = navRef.current?.querySelectorAll<HTMLButtonElement>(
          "[data-pan-index]"
        );
        if (!buttons) return;
        buttons.forEach((btn) => {
          const idx = Number(btn.dataset.panIndex);
          const isActive = idx === activeIndex;
          btn.dataset.active = isActive ? "true" : "false";
        });
      };

      updateActiveButton(0);

      const mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion || !isDesktop) return;

          const getDistance = () =>
            Math.max(0, track.scrollWidth - wrapper.clientWidth + 64);

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              id: scrollTriggerId,
              trigger: wrapper,
              start: "top top",
              end: () => `+=${Math.max(320, getDistance())}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  gsap.set(progressBarRef.current, {
                    scaleX: Math.max(0.08, self.progress),
                  });
                }
                const nextIndex = Math.min(
                  items.length - 1,
                  Math.max(0, Math.round(self.progress * (items.length - 1)))
                );
                updateActiveButton(nextIndex);
              },
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: wrapperRef, dependencies: [items.length] }
  );

  const handleJumpTo = (index: number) => {
    const st = ScrollTrigger.getById(scrollTriggerId);
    if (!st || items.length <= 1) return;
    const progress = index / (items.length - 1);
    const targetY = st.start + (st.end - st.start) * progress;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapperRef}
      className="hidden md:flex motion-reduce:hidden min-h-screen flex-col justify-center overflow-hidden py-12"
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 md:px-8 lg:px-12">
        {header}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div
            ref={navRef}
            className="flex flex-wrap items-center gap-2"
            role="navigation"
            aria-label="Lompat cepat ke divisi kepengurusan"
          >
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-pan-index={idx}
                data-active={idx === 0 ? "true" : "false"}
                onClick={() => handleJumpTo(idx)}
                className="min-h-[44px] rounded-[12px] border-2 border-[#191A23] bg-[#F7F6F2] px-3.5 py-1.5 font-display text-xs font-semibold text-[#191A23] transition-colors cursor-pointer hover:bg-[#EAE8E1] data-[active=true]:bg-[#1D4ED8] data-[active=true]:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div
            className="h-2.5 w-44 overflow-hidden rounded-full border-2 border-[#191A23] bg-[#EAE8E1]"
            aria-hidden="true"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#1D4ED8]"
              style={{ transform: "scaleX(0.08)" }}
            />
          </div>
        </div>
      </div>

      <div className="mt-8 w-full overflow-visible">
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 pl-5 md:pl-8 lg:pl-[max(3rem,calc((100vw-1280px)/2+3rem))] pr-16 will-change-transform"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
