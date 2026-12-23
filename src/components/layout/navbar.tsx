"use client";

import { useState } from "react";
import Image from "next/image";
import { List, ArrowUpRight } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { href: "#visi-misi", label: "Visi Misi" },
  { href: "#kepengurusan", label: "Kepengurusan" },
  { href: "#program-kerja", label: "Program Kerja" },
  { href: "#dokumen", label: "Dokumen" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-[76px] w-full border-b-[1.5px] border-[#191A23] bg-[#F7F6F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8 lg:px-12">
        <a
          href="#beranda"
          className="inline-flex items-center gap-3 rounded-[10px] py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
        >
          <Image
            src="/images/logo-hmsi-placeholder.svg"
            alt="Logo HMSI Undika"
            width={40}
            height={40}
            priority
            className="h-10 w-10 shrink-0"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#191A23] whitespace-nowrap">
            HMSI Undika
          </span>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap py-2 text-[15px] font-medium text-[#191A23] underline-offset-8 decoration-2 decoration-[#1D4ED8] transition-colors hover:text-[#1D4ED8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 rounded-md px-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <Button asChild variant="brutal-outline">
            <a href="#aspirasi">
              Aspirasi
              <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="flex lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="brutal-outline"
                size="icon"
                aria-label="Buka menu navigasi"
              >
                <List className="h-6 w-6" weight="bold" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="pt-2">
                <SheetTitle className="font-display text-xl font-bold">
                  Menu HMSI Undika
                </SheetTitle>
                <p className="mt-1 text-sm text-[#3F4254]">
                  HIMA S1 Sistem Informasi Universitas Dinamika Surabaya
                </p>
              </div>

              <nav
                aria-label="Navigasi mobile"
                className="mt-8 flex flex-col gap-3"
              >
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[48px] items-center justify-between rounded-[14px] border-2 border-[#191A23] bg-[#EAE8E1] px-4 py-3 font-display text-base font-semibold text-[#191A23] transition-colors hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </a>
                ))}
                <Button asChild variant="brutal-blue" className="mt-3 w-full">
                  <a href="#aspirasi" onClick={() => setOpen(false)}>
                    Salurkan Aspirasi
                    <ArrowUpRight className="h-4 w-4" weight="bold" aria-hidden="true" />
                  </a>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
