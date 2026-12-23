const stripPillars = [
  { code: "BPH", label: "Sekretaris 1-2 & Bendahara 1-2" },
  { code: "PSDM", label: "Pengembangan Sumber Daya Mahasiswa" },
  { code: "RISTEK", label: "Riset & Teknologi" },
  { code: "HUMAS", label: "Hubungan Masyarakat" },
  { code: "KEWIRAUSAHAAN", label: "Kewirausahaan" },
  { code: "MEDKOMINFO", label: "Media, Komunikasi & Informasi" },
];

export function DivisionStrip() {
  return (
    <section
      aria-label="Pilar Divisi Kepengurusan HMSI Undika"
      className="border-y-2 border-[#191A23] bg-[#EAE8E1] py-4 overflow-hidden"
    >
      <div className="hmsi-marquee-group mx-auto max-w-[1440px]">
        <div className="hmsi-marquee-track items-center gap-4 px-4">
          {[...stripPillars, ...stripPillars].map((pillar, index) => {
            const isDuplicate = index >= stripPillars.length;
            return (
              <a
                key={`${pillar.code}-${index}`}
                href="#kepengurusan"
                aria-hidden={isDuplicate}
                tabIndex={isDuplicate ? -1 : 0}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-[12px] border-2 border-[#191A23] bg-[#F7F6F2] px-4 py-2 font-display text-sm font-bold text-[#191A23] transition-colors hover:bg-[#1D4ED8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <span className="rounded-[6px] bg-[#191A23] px-2 py-0.5 text-xs text-[#F7F6F2]">
                  {pillar.code}
                </span>
                <span className="whitespace-nowrap">{pillar.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
