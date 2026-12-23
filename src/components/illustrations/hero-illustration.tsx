export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] select-none" aria-hidden="true">
      <svg
        viewBox="0 0 520 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
      >
        {/* Layer 1: Background Orbital Rings & Grid Dots (slowest parallax) */}
        <g data-parallax-layer="1" data-parallax-speed="0.08">
          <ellipse
            cx="265"
            cy="225"
            rx="210"
            ry="135"
            transform="rotate(-14 265 225)"
            stroke="#191A23"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <ellipse
            cx="265"
            cy="225"
            rx="165"
            ry="98"
            transform="rotate(11 265 225)"
            stroke="#1D4ED8"
            strokeWidth="2"
          />
          <rect
            x="44"
            y="62"
            width="64"
            height="64"
            rx="16"
            fill="#EAE8E1"
            stroke="#191A23"
            strokeWidth="2"
          />
          <path
            d="M64 94L72 86L64 78M82 102H94"
            stroke="#191A23"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="445" cy="96" r="22" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
          <circle cx="445" cy="96" r="7" fill="#F7F6F2" stroke="#191A23" strokeWidth="2" />
        </g>

        {/* Layer 2: Central Editorial Megaphone & IS System Core (medium parallax) */}
        <g data-parallax-layer="2" data-parallax-speed="0.16">
          {/* Hard shadow base */}
          <path
            d="M148 228L340 132V312L148 248V228Z"
            transform="translate(6 8)"
            fill="#191A23"
          />
          {/* Megaphone body */}
          <path
            d="M144 222L338 124V308L144 244V222Z"
            fill="#F7F6F2"
            stroke="#191A23"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Blue mouth rim */}
          <ellipse
            cx="338"
            cy="216"
            rx="24"
            ry="92"
            fill="#1D4ED8"
            stroke="#191A23"
            strokeWidth="2.5"
          />
          <ellipse
            cx="338"
            cy="216"
            rx="10"
            ry="44"
            fill="#F7F6F2"
            stroke="#191A23"
            strokeWidth="2"
          />
          {/* Handle */}
          <path
            d="M180 256L198 326C200 334 208 338 216 336L228 333C235 331 239 323 237 315L220 269"
            fill="#EAE8E1"
            stroke="#191A23"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Tail cap */}
          <rect
            x="114"
            y="210"
            width="32"
            height="46"
            rx="10"
            fill="#191A23"
          />
          {/* System Information Code Node Card */}
          <rect
            x="166"
            y="188"
            width="92"
            height="58"
            rx="12"
            fill="#1D4ED8"
            stroke="#191A23"
            strokeWidth="2"
          />
          <path
            d="M188 210L178 217L188 224M236 210L246 217L236 224M216 204L208 230"
            stroke="#F7F6F2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Layer 3: Foreground Geometric Sparks & Network Nodes (fastest parallax) */}
        <g data-parallax-layer="3" data-parallax-speed="0.24">
          {/* 4-point star top center */}
          <path
            d="M276 54L284 74L304 82L284 90L276 110L268 90L248 82L268 74L276 54Z"
            fill="#191A23"
          />
          {/* 4-point star bottom right */}
          <path
            d="M428 296L435 313L452 320L435 327L428 344L421 327L404 320L421 313L428 296Z"
            fill="#1D4ED8"
            stroke="#191A23"
            strokeWidth="2"
          />
          {/* Signal waves */}
          <path
            d="M386 168C406 184 416 200 416 216C416 232 406 248 386 264"
            stroke="#191A23"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M412 146C438 168 450 192 450 216C450 240 438 264 412 286"
            stroke="#1D4ED8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          {/* Connected Data Nodes bottom left */}
          <circle cx="90" cy="336" r="18" fill="#F7F6F2" stroke="#191A23" strokeWidth="2.5" />
          <circle cx="90" cy="336" r="6" fill="#1D4ED8" />
          <circle cx="152" cy="368" r="12" fill="#1D4ED8" stroke="#191A23" strokeWidth="2" />
          <path d="M107 344L141 362" stroke="#191A23" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}
