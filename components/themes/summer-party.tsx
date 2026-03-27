"use client";

import { Calendar, MapPin, Shirt, User, Waves } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { InviteData } from "@/lib/invite";
import { downloadInviteCardAsPng } from "@/lib/download-invite";
import { playOceanWave } from "@/lib/sounds";
import { formatWhen, mapsHref } from "@/components/themes/invite-shared";

function SunSplashRow() {
  return (
    <div
      className="flex justify-center gap-3 font-[family-name:var(--font-vt323)] text-lg leading-none tracking-wide text-[#c2410c]"
      aria-hidden
    >
      <span>☀️</span>
      <span>🌊</span>
      <span>☀️</span>
    </div>
  );
}

function SummerCardBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-linear-to-b from-[#bae6fd]/80 via-[#fef9c3]/90 to-[#ffedd5]/85" />
      <div className="absolute inset-0 opacity-40">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(14,165,233,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(234,88,12,0.12) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />
      </div>
      <span className="absolute left-1 top-8 text-4xl opacity-20">☀️</span>
      <span className="absolute right-2 top-1/3 text-3xl opacity-20">🌴</span>
      <span className="absolute bottom-16 left-6 text-3xl opacity-20">🌊</span>
    </div>
  );
}

function SummerBeachBg() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#0369a1] via-[#38bdf8] to-[#fbbf24]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-20 opacity-70"
        style={{
          background:
            "repeating-linear-gradient(90deg, transparent, transparent 16px, rgba(14,165,233,0.35) 16px, rgba(14,165,233,0.35) 18px)",
        }}
      />
    </>
  );
}

export function SummerPartyTheme({ data }: { data: InviteData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    playOceanWave();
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
    <div className="relative min-h-[100dvh] overflow-hidden text-[#422006]">
      <SummerBeachBg />
      <div
        className="pointer-events-none absolute left-[8%] top-[20%] text-3xl opacity-50"
        style={{ animation: "seagull-fly 22s linear infinite" }}
        aria-hidden
      >
        🦅
      </div>
      <div className="pointer-events-none absolute bottom-24 left-1/2 flex -translate-x-1/2 gap-8 text-2xl opacity-70">
        <span style={{ animation: "y2k-float 2s ease-in-out infinite" }}>🩴</span>
        <span style={{ animation: "y2k-float 2.4s ease-in-out infinite", animationDelay: "0.3s" }}>
          🏐
        </span>
      </div>

      <div className="relative z-[2] flex min-h-[100dvh] flex-col items-center justify-center px-4 pb-28 pt-24 sm:px-6 sm:pb-32 sm:pt-28">
        <div
          ref={cardRef}
          data-invite-card
          className="relative z-[1] w-full max-w-[380px] overflow-hidden border-4 border-[#f59e0b] bg-[#fffbeb] shadow-[8px_8px_0_#c2410c]"
        >
          <SummerCardBackdrop />
          <div className="relative z-[1] p-5">
            <div className="-mx-5 -mt-5 mb-3 border-b-4 border-[#38bdf8] bg-[#fef3c7]/95 py-2">
              <SunSplashRow />
            </div>

            <div className="text-center text-3xl leading-none" aria-hidden>
              🌴
            </div>
            <h2 className="mt-2 text-center font-[family-name:var(--font-vt323)] text-2xl font-normal uppercase tracking-[0.12em] text-[#c2410c]">
              Summer party
            </h2>
            <p className="text-center font-[family-name:var(--font-vt323)] text-xl text-[#9a3412]">
              Hosted by {data.name}
            </p>

            <dl className="mt-4 space-y-3 font-[family-name:var(--font-vt323)] text-base">
            <div>
              <dt className="flex items-start gap-2 font-bold text-[#0284c7]">
                <User className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span className="leading-snug">Host 🏄</span>
              </dt>
              <dd className="mt-1 pl-6 text-[#422006]">{data.name}</dd>
            </div>
            <div>
              <dt className="flex items-start gap-2 font-bold text-[#0284c7]">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span className="leading-snug">Date & time ☀️</span>
              </dt>
              <dd className="mt-1 pl-6 text-[#422006]">{formatWhen(data.date, data.time)}</dd>
            </div>
            <div>
              <dt className="flex items-start gap-2 font-bold text-[#0284c7]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span className="leading-snug">Where to meet 🌊</span>
              </dt>
              <dd className="mt-1 whitespace-pre-wrap pl-6 text-[#422006]">{data.address}</dd>
            </div>
            <div>
              <dt className="flex items-start gap-2 font-bold text-[#0284c7]">
                <Shirt className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span className="leading-snug">What to wear 👙</span>
              </dt>
              <dd className="mt-1 pl-6 text-[#422006]">{data.dresscode}</dd>
            </div>
          </dl>

          <a
            href={mapsHref(data)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-full items-center justify-center gap-2 border-4 border-[#0369a1] bg-[#0ea5e9] py-3 font-[family-name:var(--font-vt323)] text-lg text-white shadow-[4px_4px_0_#0c4a6e]"
          >
            <Waves className="h-4 w-4 shrink-0" />
            Directions
          </a>
          </div>
        </div>

        <div className="relative z-[150] mt-5 w-full max-w-[380px]">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="w-full border-4 border-[#fde68a] bg-[#ea580c] py-3 font-[family-name:var(--font-vt323)] text-lg text-[#fffbeb] shadow-[4px_4px_0_#9a3412] disabled:opacity-60"
          >
            {busy ? "…" : "⬇ SAVE INVITE"}
          </button>
        </div>
      </div>
    </div>
  );
}
