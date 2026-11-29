import type { ReactNode } from "react";

const BG = "fill-[var(--site-background)]";
const SURFACE = "fill-[var(--surface)]";
const SOFT = "fill-[var(--accent-soft)]";
const FAINT = "stroke-[var(--site-faint)]";

function Float({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <g className="float" style={{ animationDelay: `${delay}s` }}>
      {children}
    </g>
  );
}

// One isometric slab; dy shifts it down the stack.
function Slab({ children, dy, top }: { children?: ReactNode; dy: number; top: string }) {
  return (
    <>
      <polygon className={top} points={`340,${220 + dy} 480,${290 + dy} 340,${360 + dy} 200,${290 + dy}`} />
      <polygon className={SURFACE} points={`200,${290 + dy} 340,${360 + dy} 340,${400 + dy} 200,${330 + dy}`} />
      <polygon className={SOFT} points={`340,${360 + dy} 480,${290 + dy} 480,${330 + dy} 340,${400 + dy}`} />
      {children}
    </>
  );
}

export function LayersIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 680 680"
    >
      <ellipse className={SURFACE} cx="340" cy="600" rx="170" ry="26" stroke="none" />
      <Float delay={-3}>
        <Slab dy={140} top={BG}>
          <path className={FAINT} d="M250 430h40M300 455h50" strokeWidth="6" />
        </Slab>
      </Float>
      <Float delay={-1.5}>
        <Slab dy={70} top={BG}>
          <circle cx="300" cy="360" r="10" />
          <circle cx="380" cy="360" r="10" />
          <path d="M310 360h60" />
        </Slab>
      </Float>
      <Float>
        <Slab dy={0} top="fill-[var(--bubble)]">
          <path className="stroke-[var(--bubble-foreground)]" d="M290 290l50 25 50-25" strokeWidth="3" />
        </Slab>
      </Float>
      <Float delay={-2}>
        <circle className={BG} cx="140" cy="150" r="40" />
        <path d="M128 136l-14 14 14 14M152 136l14 14-14 14" strokeWidth="3" />
      </Float>
      <Float delay={-4}>
        <rect className={BG} height="86" rx="18" width="140" x="490" y="100" />
        <path d="M508 148h26l12-26 16 46 12-22h38" strokeWidth="3" />
      </Float>
      <Float delay={-1}>
        <circle className="fill-[var(--site-foreground)]" cx="590" cy="440" r="32" stroke="none" />
        <path className="stroke-[var(--site-background)]" d="M576 440l10 10 18-20" strokeWidth="3" />
      </Float>
      <Float delay={-5}>
        <circle cx="110" cy="470" r="28" strokeDasharray="6 8" />
        <circle className="fill-[var(--site-foreground)]" cx="110" cy="470" r="8" stroke="none" />
      </Float>
      <path className={FAINT} d="M250 80v24M238 92h24M620 300v20M610 310h20M70 310v20M60 320h20" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="470" cy="610" r="5" />
        <circle cx="560" cy="230" r="5" />
        <circle cx="200" cy="230" r="5" />
      </g>
    </svg>
  );
}

export function PapersIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 560 520"
    >
      <ellipse className={SURFACE} cx="280" cy="470" rx="170" ry="24" stroke="none" />
      <Float delay={-2}>
        <rect className={SURFACE} height="300" rx="16" transform="rotate(-12 270 260)" width="240" x="150" y="110" />
      </Float>
      <Float delay={-4}>
        <rect className={SOFT} height="300" rx="16" transform="rotate(-3 280 260)" width="240" x="160" y="110" />
      </Float>
      <Float>
        <g transform="rotate(8 290 260)">
          <rect className={BG} height="300" rx="16" width="240" x="170" y="110" />
          <path d="M200 160h120" strokeWidth="8" />
          <path className={FAINT} d="M200 200h180M200 225h150M200 250h170" strokeWidth="4" />
          <rect className="fill-[var(--bubble)]" height="76" rx="10" stroke="none" width="180" x="200" y="280" />
          <path className="stroke-[var(--bubble-foreground)]" d="M216 304h60M216 330h110" strokeWidth="4" />
        </g>
      </Float>
      <Float delay={-1}>
        <circle className={BG} cx="440" cy="340" r="48" strokeWidth="3" />
        <path d="M474 374l40 40" strokeWidth="10" />
        <path className={FAINT} d="M418 330a24 24 0 0 1 22-14" strokeWidth="3" />
      </Float>
      <path className={FAINT} d="M90 140v22M79 151h22M490 120v20M480 130h20" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="110" cy="380" r="5" />
        <circle cx="500" cy="220" r="5" />
      </g>
    </svg>
  );
}

export function WorkbenchIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 560 520"
    >
      <ellipse className={SURFACE} cx="280" cy="470" rx="170" ry="24" stroke="none" />
      <Float>
        <rect className={BG} height="210" rx="18" width="300" x="130" y="150" />
        <path d="M130 190h300" />
        <g className="fill-[var(--site-faint)]" stroke="none">
          <circle cx="156" cy="170" r="5" />
          <circle cx="176" cy="170" r="5" />
          <circle cx="196" cy="170" r="5" />
        </g>
        <path d="M160 230l14 12-14 12" strokeWidth="3" />
        <path d="M190 254h70" strokeWidth="4" />
        <rect className="blink fill-[var(--bubble-foreground)]" height="20" stroke="none" width="14" x="270" y="244" />
        <path className={FAINT} d="M160 290h200M160 315h150" strokeWidth="4" />
      </Float>
      <Float delay={-2}>
        <circle className={BG} cx="440" cy="130" r="36" />
        <path
          d="M476 130h12M465.5 155.5l8.4 8.4M440 166v12M414.5 155.5l-8.4 8.4M404 130h-12M414.5 104.5l-8.4-8.4M440 94V82M465.5 104.5l8.4-8.4"
          strokeWidth="8"
        />
        <circle cx="440" cy="130" r="12" />
      </Float>
      <Float delay={-4}>
        <polygon className="fill-[var(--bubble)]" points="110,350 150,370 110,390 70,370" />
        <polygon className={SURFACE} points="70,370 110,390 110,430 70,410" />
        <polygon className={SOFT} points="110,390 150,370 150,410 110,430" />
      </Float>
      <path className={FAINT} d="M480 300v20M470 310h20M90 160v22M79 171h22" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="470" cy="420" r="5" />
        <circle cx="250" cy="100" r="5" />
      </g>
    </svg>
  );
}

export function BookmarksIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 560 520"
    >
      <ellipse className={SURFACE} cx="280" cy="470" rx="170" ry="24" stroke="none" />
      <Float delay={-2}>
        <rect className={BG} height="120" rx="28" width="270" x="100" y="120" />
        <g transform="rotate(-45 160 180)">
          <rect height="20" rx="10" width="34" x="132" y="170" />
          <rect height="20" rx="10" width="34" x="154" y="170" />
        </g>
        <path className={FAINT} d="M205 160h110" strokeWidth="4" />
        <path d="M205 190h135" strokeWidth="6" />
        <path className={FAINT} d="M205 214h80" strokeWidth="4" />
      </Float>
      <Float delay={-4}>
        <rect className="fill-[var(--bubble)]" height="100" rx="28" stroke="none" width="260" x="200" y="280" />
        <path className="stroke-[var(--bubble-foreground)]" d="M232 315h170M232 345h115" strokeWidth="5" />
      </Float>
      <Float>
        <path className="fill-[var(--site-foreground)]" d="M425 70h46v86l-23-17-23 17z" />
      </Float>
      <path className={FAINT} d="M80 300v20M70 310h20M500 230v22M489 241h22" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="140" cy="390" r="5" />
        <circle cx="300" cy="90" r="5" />
      </g>
    </svg>
  );
}

export function MailIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 560 520"
    >
      <ellipse className={SURFACE} cx="280" cy="470" rx="170" ry="24" stroke="none" />
      <Float>
        <rect className={BG} height="180" rx="18" width="280" x="140" y="200" />
        <path d="M146 210l134 96 134-96" />
        <path className={FAINT} d="M146 372l96-78M414 372l-96-78" />
      </Float>
      <Float delay={-3}>
        <path className={FAINT} d="M300 170c-40 10-70 0-90-20" strokeDasharray="6 8" />
        <polygon className="fill-[var(--bubble)]" points="380,150 500,96 452,196 436,160" />
        <path className="stroke-[var(--bubble-foreground)]" d="M436 160l64-64" />
      </Float>
      <Float delay={-1.5}>
        <circle className={BG} cx="120" cy="130" r="36" />
        <text
          className="fill-[var(--site-foreground)]"
          fontSize="38"
          stroke="none"
          textAnchor="middle"
          x="120"
          y="143"
        >
          @
        </text>
      </Float>
      <path className={FAINT} d="M480 300v20M470 310h20M90 330v22M79 341h22" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="470" cy="420" r="5" />
        <circle cx="240" cy="110" r="5" />
      </g>
    </svg>
  );
}

export function SignpostIllustration() {
  return (
    <svg
      aria-hidden="true"
      className="block h-auto w-full stroke-[var(--site-foreground)]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      viewBox="0 0 560 520"
    >
      <ellipse className={SURFACE} cx="280" cy="470" rx="170" ry="24" stroke="none" />
      <path className={FAINT} d="M90 450q95-34 190 0t190 0" strokeDasharray="6 10" />
      <Float>
        <rect className={BG} height="320" rx="6" width="24" x="268" y="120" />
        <circle className="fill-[var(--site-foreground)]" cx="280" cy="112" r="14" stroke="none" />
        <polygon className={BG} points="292,150 440,150 470,185 440,220 292,220" />
        <path className={FAINT} d="M315 185h95" strokeWidth="6" />
        <polygon className="fill-[var(--bubble)]" points="268,250 140,250 110,285 140,320 268,320" />
        <path className="stroke-[var(--bubble-foreground)]" d="M160 285h85" strokeWidth="6" />
      </Float>
      <Float delay={-3}>
        <path
          className={BG}
          d="M460 300a26 26 0 0 1 26 26c0 20-26 46-26 46s-26-26-26-46a26 26 0 0 1 26-26z"
        />
        <circle className="fill-[var(--site-foreground)]" cx="460" cy="326" r="8" stroke="none" />
      </Float>
      <path className={FAINT} d="M100 160v22M89 171h22M480 100v20M470 110h20" />
      <g className="fill-[var(--site-faint)]" stroke="none">
        <circle cx="150" cy="390" r="5" />
        <circle cx="400" cy="80" r="5" />
      </g>
    </svg>
  );
}
