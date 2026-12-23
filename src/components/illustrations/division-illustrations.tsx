import type { DivisionCode } from "@/lib/schemas/organization";

export function IntiBphIllustration() {
  return (
    <svg viewBox="0 0 120 96" fill="none" className="h-20 w-24 shrink-0" aria-hidden="true">
      <rect x="14" y="14" width="92" height="68" rx="14" fill="#F7F6F2" stroke="#191A23" strokeWidth="2" />
      <rect x="26" y="26" width="28" height="20" rx="5" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
      <path d="M64 31H94M64 41H86M26 58H94M26 68H72" stroke="#191A23" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function PsdmIllustration() {
  return (
    <svg viewBox="0 0 120 96" fill="none" className="h-20 w-24 shrink-0" aria-hidden="true">
      <circle cx="44" cy="34" r="12" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
      <circle cx="78" cy="38" r="10" fill="#F7F6F2" stroke="#191A23" strokeWidth="2" />
      <path
        d="M22 74C22 59.6406 31.8497 50 44 50C56.1503 50 66 59.6406 66 74"
        fill="#F7F6F2"
        stroke="#191A23"
        strokeWidth="2"
      />
      <path
        d="M62 74C62 62.9543 69.1634 55 78 55C86.8366 55 94 62.9543 94 74"
        fill="#1D4ED8"
        stroke="#191A23"
        strokeWidth="2"
      />
    </svg>
  );
}

export function RistekHumasIllustration() {
  return (
    <svg viewBox="0 0 120 96" fill="none" className="h-20 w-24 shrink-0" aria-hidden="true">
      <rect x="18" y="18" width="84" height="58" rx="12" fill="#F7F6F2" stroke="#191A23" strokeWidth="2" />
      <path d="M40 38L30 47L40 56M80 38L90 47L80 56M64 33L56 61" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="96" cy="20" r="8" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
    </svg>
  );
}

export function KwuMedkomIllustration() {
  return (
    <svg viewBox="0 0 120 96" fill="none" className="h-20 w-24 shrink-0" aria-hidden="true">
      <rect x="22" y="18" width="52" height="52" rx="10" fill="#F7F6F2" stroke="#191A23" strokeWidth="2" />
      <rect x="31" y="27" width="14" height="14" rx="2" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
      <rect x="51" y="27" width="14" height="14" rx="2" fill="#191A23" />
      <rect x="31" y="47" width="14" height="14" rx="2" fill="#191A23" />
      <rect x="51" y="47" width="14" height="14" rx="2" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
      <circle cx="88" cy="60" r="16" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
      <path d="M82 60L87 65L96 54" stroke="#F7F6F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DivisionCardIllustration({ code }: { code: DivisionCode }) {
  switch (code) {
    case "INTI":
    case "BPH":
      return <IntiBphIllustration />;
    case "PSDM":
      return <PsdmIllustration />;
    case "RISTEK":
    case "HUMAS":
      return <RistekHumasIllustration />;
    case "KEWIRAUSAHAAN":
    case "MEDKOMINFO":
      return <KwuMedkomIllustration />;
  }
}
