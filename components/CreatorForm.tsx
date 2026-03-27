"use client";

import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  MapPin,
  Music2,
  Shirt,
  Sparkles,
  User,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import {
  type InviteData,
  type ThemeId,
  THEME_OPTIONS,
  buildInviteHref,
  encodeInvite,
} from "@/lib/invite";

const initial: InviteData = {
  name: "",
  date: "",
  time: "",
  address: "",
  dresscode: "",
  theme: "back_to_90s",
  youtubeUrl: "",
};

export function CreatorForm() {
  const [data, setData] = useState<InviteData>(initial);
  const [touched, setTouched] = useState(false);

  const requiredOk = useMemo(() => {
    return (
      data.name.trim() &&
      data.date &&
      data.time &&
      data.address.trim() &&
      data.dresscode.trim()
    );
  }, [data]);

  const fieldInvalid = useCallback(
    (key: keyof InviteData) => {
      if (!touched) return false;
      if (key === "youtubeUrl") return false;
      const v = data[key];
      if (typeof v !== "string") return false;
      return !String(v).trim();
    },
    [data, touched]
  );

  const generateInvite = () => {
    setTouched(true);
    if (!requiredOk) return;
    const payload: InviteData = {
      ...data,
      name: data.name.trim(),
      address: data.address.trim(),
      dresscode: data.dresscode.trim(),
      youtubeUrl: data.youtubeUrl.trim(),
    };
    const encoded = encodeInvite(payload);
    const href = buildInviteHref(encoded);
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const inputFrame = (invalid: boolean) =>
    `font-[family-name:var(--font-nunito)] w-full border-4 px-3 py-2 text-base outline-none transition ${
      invalid
        ? "border-red-500 bg-red-50 text-[#7f1d1d] ring-2 ring-red-300/60"
        : "border-[#a78bfa] bg-white/95 text-[#312e81] shadow-[inset_2px_2px_0_#eef2ff] focus:border-[#ec4899] focus:shadow-[inset_0_0_0_2px_rgba(236,72,153,0.2)]"
    }`;

  return (
    <motion.main
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 mx-auto flex min-h-full max-w-lg flex-col gap-4 px-4 pb-28 pt-4 sm:px-6 sm:pb-32 sm:pt-6"
    >
      <header className="text-center drop-shadow-[0_1px_0_rgba(255,255,255,0.8)]">
        <p className="font-[family-name:var(--font-nunito)] text-xs font-bold text-[#5b21b6] sm:text-sm">
          © 199X · 1 credit = 1 party
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-press-start)] text-[clamp(1.05rem,6.5vw,1.85rem)] leading-[1.12] tracking-tight text-[#db2777] drop-shadow-[4px_4px_0_#fde047] sm:text-[clamp(1.15rem,5.5vw,2rem)]">
          IT&apos;S MY
          <br />
          PARTY
        </h1>
        <p className="mt-2 font-[family-name:var(--font-nunito)] text-base font-semibold text-[#312e81] sm:text-lg">
          Build your invite
        </p>
      </header>

      <section className="border-4 border-t-white border-l-white border-b-[#f472b6] border-r-[#f472b6] bg-[#fefce8]/95 p-3 shadow-[6px_6px_0_#a78bfa,inset_0_0_0_1px_rgba(255,255,255,0.6)] backdrop-blur-sm sm:p-4">
        <div className="mb-3 border-b-2 border-[#38bdf8]/50 pb-1.5 text-center font-[family-name:var(--font-nunito)] text-xs font-extrabold uppercase tracking-wide text-[#312e81] sm:text-sm">
          Party details
        </div>

        <div className="space-y-3">
          <label className="block">
            <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
              <User className="h-4 w-4 shrink-0 text-[#db2777]" /> Host name
            </span>
            <input
              className={inputFrame(fieldInvalid("name"))}
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="PLAYER NAME"
              autoComplete="name"
            />
          </label>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3">
            <label className="block">
              <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
                <CalendarDays className="h-4 w-4 shrink-0 text-[#db2777]" /> Event date
              </span>
              <input
                type="date"
                className={inputFrame(fieldInvalid("date"))}
                value={data.date}
                onChange={(e) => setData({ ...data, date: e.target.value })}
              />
            </label>
            <label className="block">
              <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
                <Clock className="h-4 w-4 shrink-0 text-[#db2777]" /> Event time
              </span>
              <input
                type="time"
                className={inputFrame(fieldInvalid("time"))}
                value={data.time}
                onChange={(e) => setData({ ...data, time: e.target.value })}
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-[#db2777]" /> Address
            </span>
            <input
              className={inputFrame(fieldInvalid("address"))}
              value={data.address}
              onChange={(e) => setData({ ...data, address: e.target.value })}
              placeholder="LEVEL / STAGE LOCATION"
            />
          </label>

          <label className="block">
            <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
              <Shirt className="h-4 w-4 shrink-0 text-[#db2777]" /> Dress code
            </span>
            <input
              className={inputFrame(fieldInvalid("dresscode"))}
              value={data.dresscode}
              onChange={(e) => setData({ ...data, dresscode: e.target.value })}
              placeholder="CASUAL / COSTUME"
            />
          </label>

          <label className="block">
            <span className="mb-1 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-bold uppercase tracking-wide text-[#1e293b] sm:text-sm">
              <Music2 className="h-4 w-4 shrink-0 text-[#db2777]" /> YouTube URL (BGM)
            </span>
            <input
              className={inputFrame(false)}
              value={data.youtubeUrl}
              onChange={(e) => setData({ ...data, youtubeUrl: e.target.value })}
              placeholder="HTTPS://..."
            />
            <p className="mt-1 font-[family-name:var(--font-nunito)] text-sm text-[#64748b]">
              Optional — leave empty for a silent invite.
            </p>
          </label>

          <div>
            <p className="mb-2 flex items-center gap-2 font-[family-name:var(--font-nunito)] text-xs font-extrabold uppercase tracking-wide text-[#5b21b6] sm:text-sm">
              <Sparkles className="h-4 w-4 shrink-0 text-[#db2777]" /> Select theme
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
              {THEME_OPTIONS.map((opt) => {
                const selected = data.theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setData({ ...data, theme: opt.id as ThemeId })}
                    className={`flex items-center gap-3 border-4 p-2.5 text-left transition ${
                      selected
                        ? "border-[#fde047] bg-[#fef9c3] shadow-[4px_4px_0_#f472b6,0_0_14px_rgba(244,114,182,0.35)]"
                        : "border-[#c4b5fd] bg-white/80 hover:border-[#38bdf8]"
                    }`}
                  >
                    <span className="text-2xl leading-none" aria-hidden>
                      {opt.emoji}
                    </span>
                    <span className="font-[family-name:var(--font-nunito)] text-sm font-bold leading-snug text-[#312e81] sm:text-base">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {touched && !requiredOk && (
          <p className="mt-4 text-center font-[family-name:var(--font-nunito)] text-base font-semibold text-red-600">
            Fill all fields to continue.
          </p>
        )}

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={generateInvite}
            className="w-full max-w-sm border-4 border-t-white border-l-white border-b-[#a21caf] border-r-[#a21caf] bg-linear-to-r from-[#ec4899] via-[#f472b6] to-[#facc15] py-3 text-center font-[family-name:var(--font-press-start)] text-[10px] leading-snug text-white shadow-[6px_6px_0_#6d28d9] [text-shadow:0_1px_2px_rgba(0,0,0,0.35)] active:translate-y-1 active:shadow-[3px_3px_0_#6d28d9] sm:py-4 sm:text-[12px]"
          >
            PRESS START
            <br />
            <span className="text-[9px] font-normal text-white/95 sm:text-[11px]">GENERATE INVITE</span>
          </button>
        </div>
      </section>
    </motion.main>
  );
}
