"use client";

import { Calendar, MapPin, Shirt, Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { InviteData } from "@/lib/invite";
import { downloadInviteCardAsPng } from "@/lib/download-invite";
import { playSparkleChime } from "@/lib/sounds";
import { formatWhen, mapsHref } from "@/components/themes/invite-shared";

function QueenCardBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-linear-to-br from-[#fce7f3]/95 via-[#fdf2f8] to-[#ede9fe]/90" />
      <div className="absolute inset-0 opacity-30">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(219,39,119,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(219,39,119,0.12) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
      </div>
      {/* Keep sparkles in lower corners only — upper ones sat in the title/name band and showed through on PNG capture */}
      <span className="absolute bottom-24 left-4 text-3xl opacity-15">✦</span>
      <span className="absolute bottom-12 right-2 text-2xl opacity-20">✦</span>
    </div>
  );
}

function CrownBar() {
  return (
    <div className="overflow-hidden border-b-4 border-[#f472b6] bg-linear-to-r from-[#db2777] via-[#ec4899] to-[#a855f7] px-2 py-2">
      <div className="flex h-10 items-center justify-center gap-3 sm:h-11">
        <span className="select-none text-base leading-none text-[#fef08a] sm:text-lg" aria-hidden>
          ♥
        </span>
        <span className="text-[1.35rem] leading-none sm:text-xl" aria-hidden>
          👑
        </span>
        <span className="select-none text-base leading-none text-[#fef08a] sm:text-lg" aria-hidden>
          ♥
        </span>
      </div>
    </div>
  );
}

export function HeyBarbieTheme({ data }: { data: InviteData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [hearts] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${(i * 19) % 100}%`,
      top: `${(i % 5) * 14}%`,
      delay: `${(i % 6) * 0.12}s`,
    }))
  );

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
    <div className="relative min-h-[100dvh] overflow-hidden text-[#4a044e]">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#be185d] via-[#f472b6] to-[#fbcfe8]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.18]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>
      <div className="game-scanlines pointer-events-none absolute inset-0 opacity-[0.07]" />

      {hearts.map((h) => (
        <span
          key={h.id}
          className="pointer-events-none absolute text-base opacity-25"
          style={{
            left: h.left,
            top: h.top,
            animation: `confetti-fall ${4 + (h.id % 3)}s linear ${h.delay} infinite`,
          }}
          aria-hidden
        >
          ♥
        </span>
      ))}

      <div className="relative z-[2] flex min-h-[100dvh] flex-col items-center justify-center px-4 pb-12 pt-20 sm:px-6 sm:pt-24">
        <div
          ref={cardRef}
          data-invite-card
          className="relative w-full max-w-[380px] overflow-hidden border-4 border-[#db2777] bg-[#fff0f5] shadow-[8px_8px_0_#831843]"
        >
          <QueenCardBackdrop />

          <div className="relative z-[1] isolate">
            <CrownBar />

            <div className="relative z-10 bg-[#fff0f5] p-5 pt-4">
              <h2 className="text-balance text-center font-[family-name:var(--font-press-start)] text-[9px] leading-snug text-[#9d174d] sm:text-[10px] sm:leading-relaxed">
                HEY QUEEN IT&apos;S A PARTY
              </h2>
              <p className="relative z-10 mt-1 text-center font-[family-name:var(--font-vt323)] text-lg text-[#86198f] sm:text-xl">
                hosted by the queen herself: {data.name}
              </p>

              <dl className="mt-4 space-y-3 font-[family-name:var(--font-vt323)] text-base">
                <div>
                  <dt className="flex items-start gap-2 font-bold text-[#db2777]">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span className="leading-snug">Queen / Host</span>
                  </dt>
                  <dd className="mt-1 pl-6 text-[#4a044e]">{data.name}</dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2 font-bold text-[#db2777]">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span className="leading-snug">CROWN NIGHT (When)</span>
                  </dt>
                  <dd className="mt-1 pl-6 text-[#4a044e]">{formatWhen(data.date, data.time)}</dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2 font-bold text-[#db2777]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span className="leading-snug">PALACE / VENUE (Where)</span>
                  </dt>
                  <dd className="mt-1 whitespace-pre-wrap pl-6 text-[#4a044e]">{data.address}</dd>
                </div>
                <div>
                  <dt className="flex items-start gap-2 font-bold text-[#db2777]">
                    <Shirt className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    <span className="leading-snug">RUNWAY LOOK (Dress code)</span>
                  </dt>
                  <dd className="mt-1 pl-6 text-[#4a044e]">{data.dresscode}</dd>
                </div>
              </dl>

              <a
                href={mapsHref(data)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center border-4 border-[#9d174d] bg-[#db2777] py-3 font-[family-name:var(--font-press-start)] text-[9px] text-white shadow-[4px_4px_0_#4c0519] transition hover:bg-[#be185d] sm:text-[10px]"
              >
                OPEN MAP
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-[150] mt-5 w-full max-w-[380px]">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="w-full border-4 border-[#fbcfe8] bg-[#be185d] py-3 font-[family-name:var(--font-press-start)] text-[10px] text-[#fdf2f8] shadow-[4px_4px_0_#4a044e] disabled:opacity-60 sm:text-[11px]"
          >
            {busy ? "…" : "SAVE INVITE"}
          </button>
        </div>
      </div>
    </div>
  );
}
