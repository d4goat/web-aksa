"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CalendarBlank,
  FolderOpen,
  UsersThree,
  WarningCircle,
  ArrowsClockwise,
} from "@phosphor-icons/react";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { DivisionCode, WorkProgram } from "@/lib/schemas/organization";

interface ProgramsFilterGridProps {
  programs: WorkProgram[];
  hasError?: boolean;
}

const filterOptions: Array<{ value: "ALL" | DivisionCode; label: string }> = [
  { value: "ALL", label: "Semua" },
  { value: "PSDM", label: "PSDM" },
  { value: "RISTEK", label: "Ristek" },
  { value: "HUMAS", label: "Humas" },
  { value: "KEWIRAUSAHAAN", label: "Kewirausahaan" },
  { value: "MEDKOMINFO", label: "Medkominfo" },
  { value: "BPH", label: "BPH" },
];

const statusLabelMap: Record<WorkProgram["status"], string> = {
  terjadwal: "Terjadwal",
  berlangsung: "Berlangsung",
  selesai: "Selesai",
};

export function ProgramsSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {[0, 1, 2, 3].map((item) => (
        <Skeleton key={item} className="h-[260px] w-full p-6" />
      ))}
    </div>
  );
}

export function ProgramsFilterGrid({
  programs,
  hasError = false,
}: ProgramsFilterGridProps) {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<"ALL" | DivisionCode>("ALL");
  const [selectedProgram, setSelectedProgram] = useState<WorkProgram | null>(null);

  if (hasError) {
    return (
      <div className="mt-8 brutal-card bg-[#EAE8E1] p-8 text-center">
        <WarningCircle
          className="mx-auto h-10 w-10 text-[#191A23]"
          weight="bold"
          aria-hidden="true"
        />
        <h3 className="mt-3 font-display text-xl font-bold">
          Daftar Program Kerja Gagal Dimuat
        </h3>
        <p className="mt-2 text-sm text-[#3F4254]">
          Silakan muat ulang halaman untuk mencoba mengambil data program kerja.
        </p>
        <Button
          type="button"
          variant="brutal-dark"
          onClick={() => router.refresh()}
          className="mt-5"
        >
          <ArrowsClockwise className="h-4 w-4" weight="bold" aria-hidden="true" />
          Muat Ulang
        </Button>
      </div>
    );
  }

  const filteredPrograms =
    activeFilter === "ALL"
      ? programs
      : programs.filter((prog) => prog.divisionCode === activeFilter);

  return (
    <div className="mt-8">
      <div
        className="flex flex-wrap items-center gap-2.5"
        role="group"
        aria-label="Filter program kerja per divisi"
      >
        {filterOptions.map((option) => {
          const isActive = activeFilter === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setActiveFilter(option.value)}
              aria-pressed={isActive}
              className={cn(
                "min-h-[44px] rounded-[12px] border-2 border-[#191A23] px-4 py-2 font-display text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2",
                isActive
                  ? "bg-[#1D4ED8] text-white"
                  : "bg-[#F7F6F2] text-[#191A23] hover:bg-[#EAE8E1]"
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {filteredPrograms.length === 0 ? (
        <div className="mt-8 brutal-card bg-[#EAE8E1] p-8 text-center">
          <FolderOpen
            className="mx-auto h-10 w-10 text-[#191A23]"
            weight="bold"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-xl font-bold">
            Belum ada program kerja untuk divisi ini
          </h3>
          <p className="mt-2 text-sm text-[#3F4254]">
            Pilih divisi lain atau tampilkan kembali seluruh program kerja yang
            tersedia.
          </p>
          <Button
            type="button"
            variant="brutal-dark"
            onClick={() => setActiveFilter("ALL")}
            className="mt-5"
          >
            Reset Filter
          </Button>
        </div>
      ) : (
        <RevealOnScroll
          variant="stagger"
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {filteredPrograms.map((program, idx) => {
            const isDark =
              activeFilter === "ALL"
                ? program.highlightVariant === "dark"
                : idx % 2 === 1;

            return (
              <article
                key={program.id}
                data-reveal-item
                className={cn(
                  "brutal-card flex flex-col justify-between p-6 md:p-8 transition-transform duration-150",
                  isDark
                    ? "bg-[#191A23] text-[#F7F6F2]"
                    : "bg-[#F7F6F2] text-[#191A23]"
                )}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={isDark ? "light" : "blue"}>
                        {program.divisionCode}
                      </Badge>
                      <Badge variant="warm">Misi {program.missionNumber}</Badge>
                    </div>
                    <span
                      className={cn(
                        "font-display text-xs font-semibold uppercase tracking-[0.03em]",
                        isDark ? "text-[#EAE8E1]" : "text-[#3F4254]"
                      )}
                    >
                      {statusLabelMap[program.status]}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl md:text-2xl font-bold leading-snug">
                    <span
                      className={cn(
                        "inline box-decoration-clone rounded-[8px] px-2.5 py-0.5 leading-[1.45]",
                        isDark
                          ? "bg-[#F7F6F2] text-[#191A23]"
                          : "bg-[#1D4ED8] text-white"
                      )}
                    >
                      {program.title}
                    </span>
                  </h3>

                  <p
                    className={cn(
                      "mt-4 text-sm md:text-[15px] leading-[1.6]",
                      isDark ? "text-[#EAE8E1]" : "text-[#3F4254]"
                    )}
                  >
                    {program.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-current/20 pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <UsersThree
                      className="h-4 w-4 shrink-0"
                      weight="bold"
                      aria-hidden="true"
                    />
                    <span>{program.targetAudience}</span>
                  </div>

                  <Button
                    type="button"
                    variant={isDark ? "brutal-light" : "brutal-dark"}
                    size="sm"
                    onClick={() => setSelectedProgram(program)}
                  >
                    Detail Program
                    <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </Button>
                </div>
              </article>
            );
          })}
        </RevealOnScroll>
      )}

      <Dialog
        open={selectedProgram !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProgram(null);
        }}
      >
        <DialogContent>
          {selectedProgram && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="blue">{selectedProgram.divisionCode}</Badge>
                  <Badge variant="warm">
                    Terkait Misi {selectedProgram.missionNumber}
                  </Badge>
                  <Badge variant="light">
                    {statusLabelMap[selectedProgram.status]}
                  </Badge>
                </div>
                <DialogTitle className="mt-2">
                  {selectedProgram.title}
                </DialogTitle>
                <DialogDescription>{selectedProgram.summary}</DialogDescription>
              </DialogHeader>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-[16px] border-2 border-[#191A23] bg-[#EAE8E1] p-4">
                  <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.04em] text-[#191A23]">
                    <UsersThree className="h-4 w-4" weight="bold" aria-hidden="true" />
                    Sasaran Peserta
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#3F4254]">
                    {selectedProgram.targetAudience}
                  </p>
                </div>

                <div className="rounded-[16px] border-2 border-[#191A23] bg-[#EAE8E1] p-4">
                  <p className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.04em] text-[#191A23]">
                    <CalendarBlank className="h-4 w-4" weight="bold" aria-hidden="true" />
                    Jadwal Pelaksanaan
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#3F4254]">
                    {selectedProgram.scheduleLabel}
                  </p>
                </div>
              </div>

              {selectedProgram.partners && selectedProgram.partners.length > 0 && (
                <div className="mt-5">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.04em] text-[#191A23]">
                    Pihak &amp; Kolaborator Terkait
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProgram.partners.map((partner) => (
                      <Badge key={partner} variant="warm">
                        {partner}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
