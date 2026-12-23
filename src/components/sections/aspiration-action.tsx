"use client";

import { useState } from "react";
import { ArrowUpRight, ChatCircleText, InstagramLogo } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AspirationActionProps {
  formUrl: string;
  isPlaceholder: boolean;
  scheduleNote: string;
  instagramUrl?: string;
  instagramHandle?: string;
}

export function AspirationAction({
  formUrl,
  isPlaceholder,
  scheduleNote,
  instagramUrl,
  instagramHandle,
}: AspirationActionProps) {
  const [open, setOpen] = useState(false);

  if (!isPlaceholder) {
    return (
      <Button asChild variant="brutal-blue" size="lg">
        <a href={formUrl} target="_blank" rel="noopener noreferrer">
          Isi Form Aspirasi
          <ArrowUpRight className="h-5 w-5" weight="bold" aria-hidden="true" />
        </a>
      </Button>
    );
  }

  return (
    <>
      <Button
        type="button"
        variant="brutal-blue"
        size="lg"
        onClick={() => setOpen(true)}
      >
        Isi Form Aspirasi
        <ArrowUpRight className="h-5 w-5" weight="bold" aria-hidden="true" />
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Badge variant="blue">Google Forms Kuartalan</Badge>
              <Badge variant="warm">Pembaruan Tautan</Badge>
            </div>
            <DialogTitle className="mt-2">
              Tautan Google Forms Kuartal Sedang Diperbarui
            </DialogTitle>
            <DialogDescription>
              Tautan formulir aspirasi untuk periode kuartal berjalan sedang
              disiapkan oleh pengurus HMSI Undika.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 rounded-[18px] border-2 border-[#191A23] bg-[#EAE8E1] p-4 text-sm text-[#3F4254]">
            <p className="flex items-center gap-2 font-display font-bold text-[#191A23]">
              <ChatCircleText className="h-5 w-5 text-[#1D4ED8]" weight="bold" aria-hidden="true" />
              Mekanisme Aspirasi Resmi
            </p>
            <p className="mt-2 leading-relaxed">{scheduleNote}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              asChild
              variant="brutal-dark"
              onClick={() => setOpen(false)}
            >
              <a href="#dokumen">Lihat Dokumen Mekanisme Aspirasi</a>
            </Button>
            {instagramUrl && (
              <Button asChild variant="brutal-outline">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramLogo className="h-4 w-4" weight="bold" aria-hidden="true" />
                  Pantau {instagramHandle ?? "Instagram HMSI"}
                </a>
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
