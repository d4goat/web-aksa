"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  DownloadSimple,
  Eye,
  FilePdf,
  MagnifyingGlass,
  WarningCircle,
  ArrowsClockwise,
} from "@phosphor-icons/react";
import { RevealOnScroll } from "@/components/motion/reveal-on-scroll";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { PublicDocument } from "@/lib/schemas/organization";

interface DocumentsDirectoryProps {
  documents: PublicDocument[];
  hasError?: boolean;
}

const categoryOptions: Array<{
  value: "ALL" | PublicDocument["category"];
  label: string;
}> = [
  { value: "ALL", label: "Semua" },
  { value: "rekrutmen", label: "Rekrutmen" },
  { value: "organisasi", label: "Organisasi" },
  { value: "transparansi", label: "Transparansi" },
];

const categoryLabelMap: Record<PublicDocument["category"], string> = {
  rekrutmen: "Rekrutmen",
  organisasi: "Organisasi",
  transparansi: "Transparansi",
};

export function DocumentsSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1, 2].map((item) => (
        <Skeleton key={item} className="h-28 w-full p-6" />
      ))}
    </div>
  );
}

export function DocumentsDirectory({
  documents,
  hasError = false,
}: DocumentsDirectoryProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "ALL" | PublicDocument["category"]
  >("ALL");
  const [previewDoc, setPreviewDoc] = useState<PublicDocument | null>(null);

  if (hasError) {
    return (
      <div className="mt-10 brutal-card bg-[#EAE8E1] p-8 text-center">
        <WarningCircle
          className="mx-auto h-10 w-10 text-[#191A23]"
          weight="bold"
          aria-hidden="true"
        />
        <h3 className="mt-3 font-display text-xl font-bold">
          Direktori Dokumen Gagal Dimuat
        </h3>
        <p className="mt-2 text-sm text-[#3F4254]">
          Terjadi kesalahan saat membaca daftar dokumen publik.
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

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDocs = documents.filter((doc) => {
    const matchesCategory =
      categoryFilter === "ALL" || doc.category === categoryFilter;
    const matchesSearch =
      normalizedQuery === "" ||
      doc.title.toLowerCase().includes(normalizedQuery) ||
      doc.description.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    setSearchQuery("");
    setCategoryFilter("ALL");
  };

  return (
    <div id="dokumen-list" className="mt-10">
      <div className="flex flex-col gap-4 rounded-[24px] border-2 border-[#191A23] bg-[#EAE8E1] p-5 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-sm">
          <label
            htmlFor="doc-search"
            className="block font-display text-xs font-bold uppercase tracking-[0.04em] text-[#191A23]"
          >
            Cari Dokumen Publik
          </label>
          <div className="relative mt-2">
            <MagnifyingGlass
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3F4254]"
              weight="bold"
              aria-hidden="true"
            />
            <Input
              id="doc-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Contoh: Rekrutmen 2027, BPH, Aspirasi..."
              aria-label="Cari dokumen publik"
              className="pl-10"
            />
          </div>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter kategori dokumen"
        >
          {categoryOptions.map((opt) => {
            const isActive = categoryFilter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setCategoryFilter(opt.value)}
                aria-pressed={isActive}
                className={cn(
                  "min-h-[44px] rounded-[12px] border-2 border-[#191A23] px-3.5 py-2 font-display text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2",
                  isActive
                    ? "bg-[#1D4ED8] text-white"
                    : "bg-[#F7F6F2] text-[#191A23] hover:bg-white"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredDocs.length === 0 ? (
        <div className="mt-6 brutal-card bg-[#F7F6F2] p-8 text-center">
          <FilePdf
            className="mx-auto h-10 w-10 text-[#191A23]"
            weight="bold"
            aria-hidden="true"
          />
          <h3 className="mt-3 font-display text-xl font-bold">
            Dokumen tidak ditemukan
          </h3>
          <p className="mt-2 text-sm text-[#3F4254]">
            Tidak ada dokumen yang cocok dengan kata kunci atau kategori yang
            dipilih.
          </p>
          <Button
            type="button"
            variant="brutal-dark"
            onClick={resetFilters}
            className="mt-5"
          >
            Reset Pencarian
          </Button>
        </div>
      ) : (
        <RevealOnScroll variant="stagger" staggerDelay={0.06} className="mt-6 space-y-4">
          {filteredDocs.map((doc) => (
            <article
              key={doc.id}
              data-reveal-item
              className={cn(
                "brutal-card flex flex-col justify-between gap-5 p-6 md:flex-row md:items-center",
                doc.isFeatured ? "bg-[#F7F6F2]" : "bg-[#F7F6F2]"
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {doc.isFeatured && (
                    <Badge variant="blue">Dokumen Prioritas</Badge>
                  )}
                  <Badge variant="warm">{categoryLabelMap[doc.category]}</Badge>
                  <Badge variant="light">
                    {doc.fileFormat} | {doc.year}
                  </Badge>
                  <span className="text-xs font-medium text-[#3F4254]">
                    {doc.fileSizeLabel}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#191A23]">
                  {doc.title}
                </h3>

                <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-[#3F4254]">
                  {doc.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button
                  type="button"
                  variant="brutal-outline"
                  onClick={() => setPreviewDoc(doc)}
                >
                  <Eye className="h-4 w-4" weight="bold" aria-hidden="true" />
                  Pratinjau
                </Button>

                <Button
                  asChild
                  variant={doc.isFeatured ? "brutal-blue" : "brutal-dark"}
                >
                  <a href={doc.fileUrl} download>
                    <DownloadSimple
                      className="h-4 w-4"
                      weight="bold"
                      aria-hidden="true"
                    />
                    Unduh PDF
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </RevealOnScroll>
      )}

      <Dialog
        open={previewDoc !== null}
        onOpenChange={(open) => {
          if (!open) setPreviewDoc(null);
        }}
      >
        <DialogContent>
          {previewDoc && (
            <>
              <DialogHeader>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="blue">
                    {categoryLabelMap[previewDoc.category]}
                  </Badge>
                  <Badge variant="warm">{previewDoc.fileFormat}</Badge>
                  <Badge variant="light">{previewDoc.year}</Badge>
                </div>
                <DialogTitle className="mt-2">{previewDoc.title}</DialogTitle>
                <DialogDescription>{previewDoc.description}</DialogDescription>
              </DialogHeader>

              <div className="mt-5 rounded-[18px] border-2 border-[#191A23] bg-[#EAE8E1] p-4 space-y-2 text-sm text-[#3F4254]">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#191A23]">
                    Tanggal Rilis
                  </span>
                  <span>{previewDoc.publishedDate}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#191A23]">
                    Format &amp; Status Berkas
                  </span>
                  <span>
                    {previewDoc.fileFormat} ({previewDoc.fileSizeLabel})
                  </span>
                </div>
                {previewDoc.isPlaceholderFile && (
                  <p className="border-t border-[#D6D3C9] pt-2 text-xs leading-relaxed">
                    Berkas ini adalah PDF template resmi Fase 1 agar alur unduh
                    berfungsi penuh dan siap diganti dengan PDF final pengurus.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <Button asChild variant="brutal-blue">
                  <a href={previewDoc.fileUrl} download>
                    <DownloadSimple
                      className="h-4 w-4"
                      weight="bold"
                      aria-hidden="true"
                    />
                    Unduh PDF Sekarang
                  </a>
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
