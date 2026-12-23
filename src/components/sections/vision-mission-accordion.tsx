"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { MissionItem } from "@/lib/schemas/organization";

export function VisionMissionAccordion({
  missions,
}: {
  missions: MissionItem[];
}) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={missions[0]?.id}
      className="flex flex-col gap-4"
    >
      {missions.map((mission) => {
        const numberLabel = String(mission.number).padStart(2, "0");
        return (
          <AccordionItem
            key={mission.id}
            value={mission.id}
            data-reveal-item
          >
            <AccordionTrigger>
              <div className="flex items-center gap-4 md:gap-6">
                <span className="font-display text-2xl md:text-4xl font-bold tracking-tight">
                  {numberLabel}
                </span>
                <span className="font-display text-base md:text-xl font-semibold leading-snug">
                  {mission.title}
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="border-t-2 border-current/20 pt-5 space-y-4">
                <p className="text-[15px] md:text-base leading-[1.6] max-w-[70ch]">
                  {mission.statement}
                </p>

                <div className="rounded-[18px] border-2 border-[#191A23] bg-[#F7F6F2] p-4 md:p-5 text-[#191A23]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold uppercase tracking-[0.04em] text-[#1D4ED8]">
                      Contoh Program: {mission.exampleProgramTitle}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {mission.relatedDivisions.map((divCode) => (
                        <Badge key={divCode} variant="warm">
                          {divCode}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-sm md:text-[15px] leading-relaxed text-[#3F4254]">
                    {mission.exampleProgramDetail}
                  </p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
