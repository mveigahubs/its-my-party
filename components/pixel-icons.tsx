import type { ReactNode } from "react";

/** Neon pixel-art style icons (16×16 grid, crisp edges) for homepage 5×3 grid */

function P({
  children,
  accent,
}: {
  children: ReactNode;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-full w-full"
      style={{
        imageRendering: "pixelated",
        shapeRendering: "crispEdges",
        color: accent ?? "#39ff14",
      }}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export const PIXEL_GRID_ICONS: ReactNode[] = [
  /* cassette */
  <P key="c" accent="#ff00ff">
    <rect x="2" y="5" width="12" height="6" fill="currentColor" opacity={0.9} />
    <rect x="4" y="7" width="8" height="2" fill="#111" />
    <rect x="5" y="4" width="6" height="1" fill="#ffff00" />
  </P>,
  /* floppy */
  <P key="f" accent="#00ffff">
    <rect x="3" y="2" width="10" height="11" fill="currentColor" opacity={0.85} />
    <rect x="5" y="4" width="6" height="5" fill="#111827" />
    <rect x="6" y="13" width="4" height="1" fill="#fbbf24" />
  </P>,
  /* CRT */
  <P key="crt" accent="#a78bfa">
    <rect x="2" y="3" width="12" height="9" fill="currentColor" opacity={0.9} />
    <rect x="4" y="5" width="8" height="5" fill="#0f172a" />
    <rect x="6" y="13" width="4" height="2" fill="#64748b" />
  </P>,
  /* skates */
  <P key="sk" accent="#f472b6">
    <rect x="2" y="10" width="12" height="3" fill="currentColor" />
    <rect x="3" y="6" width="4" height="5" fill="#38bdf8" />
    <rect x="9" y="6" width="4" height="5" fill="#38bdf8" />
  </P>,
  /* boombox */
  <P key="bm" accent="#facc15">
    <rect x="1" y="5" width="14" height="8" fill="currentColor" opacity={0.95} />
    <rect x="2" y="6" width="4" height="4" fill="#111" />
    <rect x="10" y="6" width="4" height="4" fill="#111" />
    <rect x="6" y="7" width="4" height="2" fill="#ef4444" />
  </P>,
  /* Nokia */
  <P key="nk" accent="#94a3b8">
    <rect x="4" y="2" width="8" height="12" fill="currentColor" />
    <rect x="5" y="4" width="6" height="4" fill="#22c55e" />
    <rect x="5" y="10" width="6" height="2" fill="#111" />
  </P>,
  /* VHS */
  <P key="vhs" accent="#fb7185">
    <rect x="2" y="4" width="12" height="8" fill="currentColor" />
    <rect x="4" y="6" width="8" height="1" fill="#fff" />
    <rect x="4" y="8" width="8" height="1" fill="#111" />
  </P>,
  /* Tamagotchi */
  <P key="tm" accent="#f97316">
    <rect x="4" y="3" width="8" height="10" fill="currentColor" />
    <rect x="6" y="6" width="4" height="4" fill="#22d3ee" />
    <rect x="6" y="11" width="2" height="1" fill="#111" />
    <rect x="8" y="11" width="2" height="1" fill="#111" />
  </P>,
  /* smiley */
  <P key="sm" accent="#fbbf24">
    <circle cx="8" cy="8" r="6" fill="currentColor" />
    <rect x="5" y="6" width="2" height="2" fill="#111" />
    <rect x="9" y="6" width="2" height="2" fill="#111" />
    <rect x="5" y="10" width="6" height="1" fill="#111" />
  </P>,
  /* lava lamp */
  <P key="lv" accent="#e879f9">
    <rect x="6" y="2" width="4" height="8" fill="currentColor" opacity={0.8} />
    <rect x="5" y="10" width="6" height="4" fill="#6366f1" />
    <rect x="6" y="12" width="4" height="2" fill="#fbbf24" />
  </P>,
  /* controller */
  <P key="gc" accent="#22c55e">
    <rect x="2" y="6" width="12" height="6" fill="currentColor" />
    <rect x="4" y="8" width="2" height="2" fill="#111" />
    <rect x="10" y="8" width="2" height="2" fill="#ef4444" />
    <rect x="7" y="9" width="2" height="1" fill="#111" />
  </P>,
  /* scrunchie */
  <P key="sc" accent="#ec4899">
    <rect x="3" y="6" width="10" height="4" fill="currentColor" />
    <rect x="2" y="7" width="2" height="2" fill="#f472b6" />
    <rect x="12" y="7" width="2" height="2" fill="#f472b6" />
  </P>,
  /* pager */
  <P key="pg" accent="#64748b">
    <rect x="4" y="3" width="8" height="10" fill="currentColor" />
    <rect x="5" y="5" width="6" height="3" fill="#111" />
    <rect x="5" y="10" width="6" height="1" fill="#22c55e" />
  </P>,
  /* CD */
  <P key="cd" accent="#38bdf8">
    <circle cx="8" cy="8" r="6" fill="currentColor" opacity={0.9} />
    <circle cx="8" cy="8" r="2" fill="#111" />
    <rect x="7" y="7" width="2" height="2" fill="#fbbf24" />
  </P>,
  /* platform shoes */
  <P key="ps" accent="#a855f7">
    <rect x="3" y="4" width="5" height="8" fill="currentColor" />
    <rect x="8" y="6" width="5" height="6" fill="#c084fc" />
    <rect x="2" y="11" width="12" height="3" fill="#111" />
  </P>,
  /* gel pen */
  <P key="gp" accent="#22d3ee">
    <rect x="2" y="5" width="12" height="3" fill="currentColor" />
    <rect x="5" y="4" width="6" height="4" fill="#f472b6" />
    <rect x="12" y="7" width="2" height="2" fill="#fbbf24" />
  </P>,
];
