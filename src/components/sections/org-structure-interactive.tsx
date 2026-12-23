"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Users,
  WarningCircle,
  ArrowsClockwise,
} from "@phosphor-icons/react";
import { HorizontalPan } from "@/components/motion/horizontal-pan";
import { DivisionCardIllustration } from "@/components/illustrations/division-illustrations";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { Division } from "@/lib/schemas/organization";

interface OrgStructureInteractiveProps {
  divisions: Division[];
  periodLabel: string;
  hasError?: boolean;
}

export function OrgStructureSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {[0, 1, 2].map((item) => (
        <Skeleton key={item} className="h-[360px] w-full p-6" />
      ))}
    </div>
  );
}

function getInitials(name: string, roleTitle: string): string {
  if (name.startsWith("[")) {
    const words = roleTitle.trim().split(/\s+/);
    return words
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");
  }
  const words = name.trim().split(/\s+/);
  return words
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

function DivisionCard({
  division,
  onSelect,
  className,
}: {
  division: Division;
  onSelect: (div: Division) => void;
  className?: string;
}) {
  const isDark = division.themeVariant === "dark";
  const isBlue = division.themeVariant === "blue";

  return (
    <article
      className={cn(
        "brutal-card flex flex-col justify-between p-6 md:p-7",
        isDark && "bg-[#191A23] text-[#F7F6F2]",
        isBlue && "bg-[#1D4ED8] text-white",
        !isDark && !isBlue && "bg-[#F7F6F2] text-[#191A23]",
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <span
              className={cn(
                "inline-block rounded-[8px] px-3 py-1 font-display text-xs font-bold uppercase tracking-[0.04em]",
                isDark || isBlue
                  ? "bg-[#F7F6F2] text-[#191A23]"
                  : "bg-[#1D4ED8] text-white"
              )}
            >
              {division.code}
            </span>
            <h3 className="font-display text-xl md:text-2xl font-bold leading-tight">
              {division.name}
            </h3>
          </div>
          <DivisionCardIllustration code={division.code} />
        </div>

        <p
          className={cn(
            "mt-4 text-sm leading-relaxed",
            isDark || isBlue ? "text-[#F7F6F2]/90" : "text-[#3F4254]"
          )}
        >
          {division.summary}
        </p>

        <div
          className={cn(
            "mt-5 rounded-[18px] border-2 border-[#191A23] p-4",
            isDark
              ? "bg-[#F7F6F2]/10 border-[#F7F6F2]/30"
              : isBlue
                ? "bg-[#F7F6F2] text-[#191A23]"
                : "bg-[#EAE8E1] text-[#191A23]"
          )}
        >
          <p className="font-display text-xs font-bold uppercase tracking-[0.04em] opacity-80">
            Susunan Jabatan ({division.members.length} Posisi)
          </p>
          <ul className="mt-2.5 space-y-2">
            {division.members.map((member) => (
              <li
                key={member.id}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <span className="font-semibold">{member.roleTitle}</span>
                <span
                  className={cn(
                    "truncate text-xs",
                    isDark ? "text-[#EAE8E1]/80" : "text-[#3F4254]"
                  )}
                >
                  {member.fullName}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-6 pt-2">
        <Button
          type="button"
          onClick={() => onSelect(division)}
          variant={isDark || isBlue ? "brutal-light" : "brutal-dark"}
          className="w-full justify-between"
        >
          <span>Lihat Detail Pengurus</span>
          <ArrowRight className="h-4 w-4" weight="bold" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}

export function OrgStructureInteractive({
  divisions,
  periodLabel,
  hasError = false,
}: OrgStructureInteractiveProps) {
  const router = useRouter();
  const [selectedDivision, setSelectedDivision] = useState<Division | null>(null);
  const [mobileTab, setMobileTab] = useState<string>("SEMUA");

  if (hasError) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12 py-12">
        <div className="brutal-card bg-[#EAE8E1] p-8 text-center">
          <WarningCircle
            className="mx-auto h-10 w-10 text-[#191A23]"
            weight="bold"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-xl font-bold">
            Data Kepengurusan Gagal Dimuat
          </h3>
          <p className="mt-2 text-sm text-[#3F4254]">
            Terjadi kendala saat memvalidasi data struktur kepengurusan.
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
      </div>
    );
  }

  if (divisions.length === 0) {
    return (
      <div className="mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12 py-12">
        <div className="brutal-card bg-[#EAE8E1] p-8 text-center">
          <Users
            className="mx-auto h-10 w-10 text-[#191A23]"
            weight="bold"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-xl font-bold">
            Belum Ada Data Kepengurusan
          </h3>
          <p className="mt-2 text-sm text-[#3F4254]">
            Struktur kepengurusan untuk {periodLabel} belum tersedia.
          </p>
          <Button
            type="button"
            variant="brutal-outline"
            onClick={() => setMobileTab("SEMUA")}
            className="mt-5"
          >
            Reset Tampilan
          </Button>
        </div>
      </div>
    );
  }

  const panItems = divisions.map((div) => ({
    id: div.id,
    label: div.shortName,
  }));

  const filteredMobileDivisions =
    mobileTab === "SEMUA"
      ? divisions
      : divisions.filter((div) => div.code === mobileTab);

  const sectionHeader = (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <h2 className="font-display text-[1.5rem] md:text-[clamp(1.75rem,2.8vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.02em]">
          <span className="brutal-highlight-blue">Bagan Kepengurusan</span>
        </h2>
        <p className="max-w-[54ch] text-[15px] md:text-base leading-[1.6] text-[#3F4254]">
          Susunan lengkap Pimpinan Inti, BPH (Sekretaris 1-2 &amp; Bendahara 1-2),
          serta 5 Divisi operasional {periodLabel}.
        </p>
      </div>
      <Badge variant="warm" className="self-start md:self-auto">
        {divisions.length} Kelompok Struktur
      </Badge>
    </div>
  );

  return (
    <>
      {/* Desktop Pinned Horizontal Scroll (disabled automatically on mobile and reduced-motion) */}
      <HorizontalPan items={panItems} header={sectionHeader}>
        {divisions.map((division) => (
          <DivisionCard
            key={division.id}
            division={division}
            onSelect={setSelectedDivision}
            className="w-[410px] lg:w-[440px] shrink-0"
          />
        ))}
      </HorizontalPan>

      {/* Mobile & Reduced-Motion Accessible Fallback */}
      <div className="block md:hidden motion-reduce:block mx-auto max-w-[1280px] px-5 md:px-8 lg:px-12 py-12">
        {sectionHeader}

        <Tabs
          value={mobileTab}
          onValueChange={setMobileTab}
          className="mt-6"
        >
          <TabsList aria-label="Filter divisi kepengurusan">
            <TabsTrigger value="SEMUA">Semua</TabsTrigger>
            {divisions.map((div) => (
              <TabsTrigger key={div.id} value={div.code}>
                {div.shortName}
              </TabsTrigger>
            ))}
          </TabsList>

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredMobileDivisions.length > 0 ? (
              filteredMobileDivisions.map((division) => (
                <DivisionCard
                  key={division.id}
                  division={division}
                  onSelect={setSelectedDivision}
                />
              ))
            ) : (
              <div className="brutal-card col-span-full bg-[#EAE8E1] p-6 text-center">
                <p className="font-display font-semibold">
                  Divisi tidak ditemukan.
                </p>
                <Button
                  type="button"
                  variant="brutal-dark"
                  onClick={() => setMobileTab("SEMUA")}
                  className="mt-4"
                >
                  Reset Filter
                </Button>
              </div>
            )}
          </div>
        </Tabs>
      </div>

      {/* Dialog Detail Pengurus */}
      <Dialog
        open={selectedDivision !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedDivision(null);
        }}
      >
        <DialogContent>
          {selectedDivision && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="blue">{selectedDivision.code}</Badge>
                  <Badge variant="warm">{periodLabel}</Badge>
                </div>
                <DialogTitle className="mt-2">
                  {selectedDivision.name}
                </DialogTitle>
                <DialogDescription>{selectedDivision.summary}</DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-[#191A23]">
                    Fokus Kerja Utama
                  </h4>
                  <ul className="mt-2.5 space-y-2">
                    {selectedDivision.focusAreas.map((area, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#3F4254]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1D4ED8]"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-sm font-bold uppercase tracking-[0.04em] text-[#191A23]">
                      Daftar Jabatan &amp; Pengurus
                    </h4>
                    <span className="text-xs text-[#3F4254]">
                      Slot data terstruktur Fase 1
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {selectedDivision.members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center gap-3 rounded-[16px] border-2 border-[#191A23] bg-[#EAE8E1] p-3.5"
                      >
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border-2 border-[#191A23] bg-[#1D4ED8] font-display text-sm font-bold text-white">
                          {getInitials(member.fullName, member.roleTitle)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-[#191A23] truncate">
                            {member.roleTitle}
                          </p>
                          <p className="text-xs text-[#3F4254] truncate">
                            {member.fullName}
                          </p>
                          {member.cohort && (
                            <p className="text-[11px] text-[#3F4254]/80">
                              Angkatan: {member.cohort}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
