"use client";

import { Calendar, MapPin, Shirt, User } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { InviteData } from "@/lib/invite";
import { downloadInviteCardAsPng } from "@/lib/download-invite";
import { play8BitCoin } from "@/lib/sounds";
import { formatWhen, mapsHref } from "@/components/themes/invite-shared";

function GameControllerSvg() {
  return (
    <svg viewBox="0 0 96 64" className="mx-auto h-14 w-24 text-[#5eead4]" aria-hidden>
      <rect x="4" y="16" width="88" height="36" rx="6" fill="#312e5a" stroke="currentColor" strokeWidth={3} />
      <rect x="14" y="26" width="14" height="14" rx="2" fill="#1e1b4b" stroke="currentColor" strokeWidth={2} />
      <rect x="68" y="26" width="14" height="14" rx="2" fill="#1e1b4b" stroke="currentColor" strokeWidth={2} />
      <circle cx="28" cy="33" r="3" fill="#f472b6" />
      <circle cx="75" cy="33" r="3" fill="#fbbf24" />
    </svg>
  );
}

function PixelInvader() {
  return (
    <div
      className="flex gap-0.5 font-[family-name:var(--font-press-start)] text-[8px] leading-none text-[#c4b5fd]"
      aria-hidden
    >
      {["█", "▄", "▄", "█"].map((c, i) => (
        <span key={i}>{c}</span>
      ))}
    </div>
  );
}

function GameNightCardBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-linear-to-br from-[#1e1b4b]/85 via-[#312e5a]/92 to-[#5b21b6]/75" />
      <div className="absolute inset-0 opacity-30">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(196,181,253,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(196,181,253,0.2) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
      </div>
      <span className="absolute bottom-10 left-1 text-4xl opacity-25">👾</span>
      <span className="absolute right-2 top-1/4 text-3xl opacity-20">🕹️</span>
      <span className="absolute left-1/4 top-8 text-2xl opacity-20">⭐</span>
    </div>
  );
}

function ArcadeBackground() {
  const floaters = [
    { emoji: "👾", left: "8%", top: "18%", delay: "0s", dur: "5s" },
    { emoji: "🕹️", left: "78%", top: "14%", delay: "-1s", dur: "6s" },
    { emoji: "🎮", left: "72%", top: "62%", delay: "-2.2s", dur: "5.5s" },
    { emoji: "💜", left: "12%", top: "58%", delay: "-0.8s", dur: "6.5s" },
    { emoji: "⭐", left: "45%", top: "8%", delay: "-3s", dur: "4.8s" },
    { emoji: "🔮", left: "88%", top: "38%", delay: "-1.5s", dur: "5.8s" },
  ];

  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#6d28d9] via-[#7c3aed] to-[#c4b5fd]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_100%,rgba(251,191,36,0.15),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.14]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 opacity-80">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="absolute bottom-0 rounded-t-lg border-2 border-[#e9d5ff]/50 bg-[#4c1d95]/85"
            style={{
              left: `${i * 22 - 4}%`,
              width: "18%",
              height: `${38 + (i % 3) * 12}%`,
              animation: `cabinet-pulse ${3.2 + i * 0.4}s ease-in-out infinite`,
              animationDelay: `${i * 0.25}s`,
            }}
          >
            <div className="mx-auto mt-2 h-[45%] w-[70%] rounded bg-[#1e1b4b]/90 ring-1 ring-[#a78bfa]/40" />
          </div>
        ))}
      </div>

      {floaters.map((f, i) => (
        <span
          key={i}
          className="pointer-events-none absolute text-2xl opacity-90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)] sm:text-3xl"
          style={{
            left: f.left,
            top: f.top,
            animation: `arcade-float ${f.dur} ease-in-out infinite`,
            animationDelay: f.delay,
          }}
          aria-hidden
        >
          {f.emoji}
        </span>
      ))}

      <div className="game-scanlines pointer-events-none absolute inset-0 opacity-[0.06]" />
    </>
  );
}

export function GameNightTheme({ data }: { data: InviteData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [boom, setBoom] = useState(true);

  useEffect(() => {
    play8BitCoin();
    const t = window.setTimeout(() => setBoom(false), 600);
    return () => clearTimeout(t);
  }, []);

  const save = async (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!cardRef.current) return;
    setBusy(true);
    try {
      await downloadInviteCardAsPng(cardRef.current);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative min-h-[100dvh] overflow-hidden text-[#ede9fe]">
      <ArcadeBackground />

      {boom && (
        <div className="pointer-events-none fixed inset-0 z-[5] flex items-center justify-center">
          <span
            className="text-7xl text-[#fbbf24]"
            style={{ animation: "pixel-explode 0.55s ease-out forwards" }}
          >
            ★
          </span>
        </div>
      )}

      <div className="relative z-[2] flex min-h-[100dvh] flex-col items-center justify-center px-4 pb-12 pt-20 sm:px-6 sm:pt-24">
        <div
          ref={cardRef}
          data-invite-card
          className="relative w-full max-w-[380px] overflow-hidden border-4 border-[#e9d5ff] bg-[#3b2f5c]/95 shadow-[0_0_32px_rgba(167,139,250,0.45),inset_0_0_0_2px_rgba(30,27,75,0.6)] backdrop-blur-sm"
        >
          <GameNightCardBackdrop />
          <div className="relative z-[1] p-5">
          <div className="absolute right-4 top-4 z-[2] flex gap-0.5 text-sm leading-none text-[#f472b6]" aria-hidden>
            ♥♥♥
          </div>

          <div className="mb-2 flex items-center justify-between pr-10">
            <div
              className="min-w-0 flex-1 overflow-hidden"
              style={{ animation: "arcade-walk 5s ease-in-out infinite" }}
            >
              <PixelInvader />
            </div>
          </div>

          <GameControllerSvg />
          <h2 className="mt-3 text-center font-[family-name:var(--font-press-start)] text-[10px] leading-relaxed text-[#fcd34d] sm:text-xs">
            GAME NIGHT
          </h2>
          <p className="text-center font-[family-name:var(--font-vt323)] text-lg text-[#ddd6fe]">
            {data.name}
          </p>

          <dl className="mt-4 space-y-3 font-[family-name:var(--font-vt323)] text-base">
            <div>
              <dt className="flex flex-wrap items-center gap-1 font-bold text-[#5eead4]">
                <User className="h-4 w-4" /> PLAYER 1 (Host) 👾
                <span className="text-[#a78bfa]" style={{ animation: "blink-cursor 1s step-end infinite" }}>
                  _
                </span>
              </dt>
              <dd className="mt-1 text-[#faf5ff]">{data.name}</dd>
            </div>
            <div>
              <dt className="flex flex-wrap items-center gap-1 font-bold text-[#5eead4]">
                <Calendar className="h-4 w-4" /> LEVEL DATE (When) 📅
                <span className="text-[#a78bfa]" style={{ animation: "blink-cursor 1s step-end infinite" }}>
                  _
                </span>
              </dt>
              <dd className="mt-1 text-[#faf5ff]">{formatWhen(data.date, data.time)}</dd>
            </div>
            <div>
              <dt className="flex flex-wrap items-center gap-1 font-bold text-[#5eead4]">
                <MapPin className="h-4 w-4" /> SPAWN POINT (Where) 📍
              </dt>
              <dd className="mt-1 whitespace-pre-wrap text-[#faf5ff]">{data.address}</dd>
            </div>
            <div>
              <dt className="flex flex-wrap items-center gap-1 font-bold text-[#5eead4]">
                <Shirt className="h-4 w-4" /> CHARACTER SKIN (Dress Code) 👾
              </dt>
              <dd className="mt-1 text-[#faf5ff]">{data.dresscode}</dd>
            </div>
          </dl>

          <a
            href={mapsHref(data)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center border-4 border-[#a78bfa] bg-[#4c1d95] py-3 font-[family-name:var(--font-press-start)] text-[9px] text-[#fcd34d] transition hover:bg-[#5b21b6] sm:text-[10px]"
          >
            OPEN MAP
          </a>
          </div>
        </div>

        <div className="relative z-[150] mt-5 w-full max-w-[380px]">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="w-full border-4 border-[#fcd34d] bg-[#4c1d95] py-3 font-[family-name:var(--font-press-start)] text-[10px] text-[#fef3c7] shadow-[0_0_20px_rgba(251,191,36,0.45)] transition hover:shadow-[0_0_32px_rgba(251,191,36,0.65)] disabled:opacity-50 sm:text-[11px]"
          >
            {busy ? "…" : "⬇ SAVE INVITE"}
          </button>
        </div>
      </div>
    </div>
  );
}
