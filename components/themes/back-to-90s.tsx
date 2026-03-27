"use client";

import { Calendar, Gift, MapPin, Shirt } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import type { InviteData } from "@/lib/invite";
import { downloadInviteCardAsPng } from "@/lib/download-invite";
import { playSparkleChime } from "@/lib/sounds";
import { formatWhen, mapsHref } from "@/components/themes/invite-shared";

/** Renders inside the invite card so PNG capture includes party art. */
function BirthdayCardBackdrop() {
  const dots = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 92}%`,
        top: `${(i * 19) % 88}%`,
        hue: i % 4 === 0 ? "#f472b6" : i % 4 === 1 ? "#fbbf24" : i % 4 === 2 ? "#38bdf8" : "#a78bfa",
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-linear-to-br from-[#fef3c7]/90 via-[#fce7f3]/95 to-[#e0f2fe]/90" />
      <div className="absolute inset-0 opacity-[0.35]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(185,28,28,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(185,28,28,0.08) 1px, transparent 1px)",
            backgroundSize: "12px 12px",
          }}
        />
      </div>
      {dots.map((d) => (
        <div
          key={d.id}
          className="absolute h-1.5 w-1.5 rounded-[1px]"
          style={{ left: d.left, top: d.top, backgroundColor: d.hue, opacity: 0.65 }}
        />
      ))}
      <span className="absolute -left-1 top-6 text-5xl opacity-25">🎈</span>
      <span className="absolute -right-2 bottom-16 text-5xl opacity-25">🎈</span>
      <span className="absolute left-1/3 top-2 text-4xl opacity-20">🎂</span>
      <span className="absolute bottom-20 right-4 text-3xl opacity-25">🎁</span>
    </div>
  );
}

export function BackTo90sTheme({ data }: { data: InviteData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    playSparkleChime();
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
    <div className="relative min-h-[100dvh] overflow-hidden text-[#1a0a14]">
      <div className="absolute inset-0 bg-linear-to-b from-[#fda4af] via-[#fcd34d] to-[#67e8f9]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.15]" aria-hidden>
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>
      <div className="game-scanlines pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="relative z-[2] flex min-h-[100dvh] flex-col items-center justify-center px-4 pb-12 pt-20 sm:px-6 sm:pt-24">
        <div
          ref={cardRef}
          data-invite-card
          className="relative w-full max-w-[380px] overflow-hidden border-4 border-[#f59e0b] bg-[#fffbeb] p-0 shadow-[8px_8px_0_#b45309,inset_0_0_0_2px_rgba(255,255,255,0.5)]"
        >
          <BirthdayCardBackdrop />
          <div className="relative z-[1] p-5">
            <div className="relative flex flex-col items-center">
              <div
                className="mb-1.5 flex items-end justify-center gap-5 text-2xl leading-none sm:text-[1.75rem]"
                aria-hidden
              >
                <span
                  className="inline-block origin-bottom"
                  style={{ animation: "birthday-cake-bob 2.4s ease-in-out infinite" }}
                >
                  🎂
                </span>
                <span
                  className="inline-block origin-bottom text-[1.15em]"
                  style={{ animation: "birthday-cake-bob 2.4s ease-in-out 0.45s infinite" }}
                >
                  🍰
                </span>
                <span
                  className="inline-block origin-bottom"
                  style={{ animation: "birthday-cake-bob 2.4s ease-in-out 0.9s infinite" }}
                >
                  🧁
                </span>
              </div>
              <h2 className="text-center font-[family-name:var(--font-press-start)] text-[10px] leading-relaxed text-[#c2410c] sm:text-xs">
                BDAY CELEBRATION
              </h2>
            </div>
            <p className="text-center font-[family-name:var(--font-vt323)] text-xl text-[#9a3412]">
              {data.name}&apos;s party
            </p>

            <dl className="mt-4 space-y-3 font-[family-name:var(--font-vt323)] text-base">
              <div>
                <dt className="flex items-start gap-2 font-bold text-[#e11d48]">
                  <Gift className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span className="leading-snug">Birthday star</span>
                </dt>
                <dd className="mt-1 pl-6 text-[#431407]">{data.name}</dd>
              </div>
              <div>
                <dt className="flex items-start gap-2 font-bold text-[#e11d48]">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span className="leading-snug">Party time</span>
                </dt>
                <dd className="mt-1 pl-6 text-[#431407]">{formatWhen(data.date, data.time)}</dd>
              </div>
              <div>
                <dt className="flex items-start gap-2 font-bold text-[#e11d48]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span className="leading-snug">Where</span>
                </dt>
                <dd className="mt-1 whitespace-pre-wrap pl-6 text-[#431407]">{data.address}</dd>
              </div>
              <div>
                <dt className="flex items-start gap-2 font-bold text-[#e11d48]">
                  <Shirt className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  <span className="leading-snug">Dress code</span>
                </dt>
                <dd className="mt-1 pl-6 text-[#431407]">{data.dresscode}</dd>
              </div>
            </dl>

            <a
              href={mapsHref(data)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center border-4 border-[#b45309] bg-linear-to-r from-[#f97316] to-[#ec4899] py-3 text-center font-[family-name:var(--font-press-start)] text-[9px] text-white shadow-[4px_4px_0_#7c2d12] sm:text-[10px]"
            >
              OPEN MAP
            </a>

            <div className="mt-3 overflow-hidden border-2 border-[#fbbf24] bg-[#fff7ed]/95 py-2">
              <div
                className="flex w-max font-[family-name:var(--font-vt323)] text-base tracking-wide text-[#c2410c]"
                style={{ animation: "marquee-scroll 14s linear infinite" }}
              >
                <span className="px-4">CAKE · GIFTS · GOOD VIBES · CAKE · GIFTS · GOOD VIBES · </span>
                <span className="px-4" aria-hidden>
                  CAKE · GIFTS · GOOD VIBES · CAKE · GIFTS · GOOD VIBES ·{" "}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-[150] mt-5 w-full max-w-[380px]">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="w-full border-4 border-[#fbbf24] bg-[#ea580c] py-3 font-[family-name:var(--font-press-start)] text-[10px] text-[#fffbeb] shadow-[4px_4px_0_#9a3412] hover:brightness-110 disabled:opacity-60 sm:text-[11px]"
          >
            {busy ? "…" : "SAVE INVITE"}
          </button>
        </div>
      </div>
    </div>
  );
}
