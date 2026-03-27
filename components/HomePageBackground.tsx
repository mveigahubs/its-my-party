"use client";

import { PIXEL_GRID_ICONS } from "@/components/pixel-icons";

const CELL = 40;
const GAP = 6;
const GRID_W = 5 * CELL + 4 * GAP;

/** Bright arcade daytime: airy violet–aqua–pink sky, soft stars, light CRT, pastel cab HUD */
function PixelCloud({
  top,
  left,
  duration,
  delay,
  scale,
}: {
  top: string;
  left: string;
  duration: number;
  delay: number;
  scale: number;
}) {
  return (
    <div
      className="pointer-events-none absolute opacity-[0.9]"
      style={{
        top,
        left,
        imageRendering: "pixelated",
        animation: `cloud-drift ${duration}s linear infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      <div className="relative h-12 w-32" style={{ transform: `scale(${scale})` }}>
        <div className="absolute bottom-0 left-0 h-8 w-8 bg-white shadow-[3px_3px_0_rgba(167,139,250,0.35)]" />
        <div className="absolute bottom-0 left-5 h-10 w-14 bg-white shadow-[3px_3px_0_rgba(167,139,250,0.3)]" />
        <div className="absolute bottom-0 left-16 h-9 w-12 bg-white shadow-[3px_3px_0_rgba(167,139,250,0.3)]" />
        <div className="absolute bottom-1 left-10 h-6 w-6 bg-white/95" />
      </div>
    </div>
  );
}

function Starfield() {
  const stars = Array.from({ length: 28 }, (_, i) => ({
    id: i,
    left: `${(i * 73 + 17) % 100}%`,
    top: `${(i * 41) % 80}%`,
    size: i % 4 === 0 ? 2 : 1,
    delay: `${(i % 10) * 0.15}s`,
  }));
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full bg-[#7c3aed]/45"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animation: `star-twinkle ${2.5 + (s.id % 4)}s ease-in-out ${s.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

export function HomePageBackground() {
  const clouds = [
    { top: "5%", left: "-5%", duration: 28, delay: 0, scale: 1 },
    { top: "12%", left: "-15%", duration: 38, delay: -8, scale: 0.85 },
    { top: "20%", left: "-8%", duration: 32, delay: -12, scale: 1.1 },
    { top: "8%", left: "-20%", duration: 45, delay: -5, scale: 0.75 },
    { top: "26%", left: "-12%", duration: 25, delay: -18, scale: 0.95 },
  ];

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-linear-to-b from-[#c4b5fd] via-[#7dd3fc] to-[#f9a8d4]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_65%_at_50%_8%,rgba(255,251,235,0.85),transparent_45%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_80%_100%,rgba(52,211,153,0.12),transparent_50%)]" />
      <Starfield />

      {clouds.map((c, i) => (
        <PixelCloud key={i} {...c} />
      ))}

      <div className="game-scanlines absolute inset-0 opacity-[0.04]" />

      <div className="absolute bottom-3 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-1 sm:bottom-4">
        <div
          className="border-4 border-t-white border-l-white border-b-[#c084fc] border-r-[#c084fc] bg-[#faf5ff]/95 px-2 py-1 text-center font-[family-name:var(--font-nunito)] text-[10px] font-extrabold uppercase tracking-widest text-[#6b21a8] shadow-[4px_4px_0_#a78bfa] sm:text-xs"
          style={{ minWidth: GRID_W + 16 }}
        >
          Item select
        </div>
        <div
          className="grid border-4 border-t-white border-l-white border-b-[#38bdf8] border-r-[#38bdf8] bg-[#e0f2fe]/90 p-1.5 shadow-[4px_4px_0_#38bdf8]"
          style={{
            gridTemplateColumns: `repeat(5, ${CELL}px)`,
            gap: GAP,
          }}
        >
          {PIXEL_GRID_ICONS.slice(0, 15).map((icon, i) => (
            <div
              key={i}
              className="flex items-center justify-center border-2 border-[#a78bfa] bg-[#ede9fe] shadow-[inset_0_2px_0_rgba(255,255,255,0.95)]"
              style={{
                width: CELL,
                height: CELL,
                animation: "icon-bob-home 2.2s ease-in-out infinite",
                animationDelay: `${(i / 15) * 1.5}s`,
              }}
            >
              <div className="h-[28px] w-[28px]">{icon}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
