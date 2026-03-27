"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Link2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ThemedInvite } from "@/components/ThemedInvite";
import { YouTubeAudioPlayer } from "@/components/YouTubeAudioPlayer";
import { downloadInviteScreenshot } from "@/lib/download-invite";
import { decodeInviteParam, getYoutubeVideoId } from "@/lib/invite";

function RetroLoader() {
  return (
    <div className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-[#050508] px-6">
      <div className="game-scanlines absolute inset-0 opacity-25" />
      <p className="relative font-[family-name:var(--font-press-start)] text-[9px] uppercase tracking-[0.25em] text-[#00ff88]">
        LOADING STAGE…
      </p>
      <div className="relative mt-6 h-5 w-full max-w-xs overflow-hidden border-4 border-[#2a2a3a] bg-[#0a0a0f] shadow-[4px_4px_0_#000]">
        <div className="h-full w-full origin-left animate-retro-bar bg-linear-to-r from-[#00ff88] via-[#ffff00] to-[#ff00aa]" />
      </div>
      <p className="relative mt-4 font-[family-name:var(--font-vt323)] text-lg text-[#7dff7d]">
        Please wait — buffering pixels…
      </p>
      <p className="relative mt-2 font-[family-name:var(--font-press-start)] text-[7px] text-[#6a7a6a]">
        DO NOT POWER OFF
      </p>
    </div>
  );
}

function ShareBar() {
  const [copyDone, setCopyDone] = useState(false);
  const [picBusy, setPicBusy] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyDone(true);
      window.setTimeout(() => setCopyDone(false), 2000);
    } catch {
      setCopyDone(false);
    }
  };

  const saveImage = async () => {
    setPicBusy(true);
    try {
      await downloadInviteScreenshot();
    } finally {
      setPicBusy(false);
    }
  };

  return (
    <div
      className="fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-[200] flex max-w-[calc(100vw-1rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-2 px-1 sm:top-5"
      role="toolbar"
      aria-label="Share invite"
    >
      <button
        type="button"
        onClick={copy}
        className="flex items-center gap-2 border-4 border-t-[#7dff7d] border-l-[#7dff7d] border-b-[#1a4d1a] border-r-[#1a4d1a] bg-[#00aa55] px-3 py-2 font-[family-name:var(--font-press-start)] text-[7px] uppercase tracking-wide text-[#0a1a0a] shadow-[5px_5px_0_#000] active:translate-y-0.5 active:shadow-[2px_2px_0_#000] sm:text-[8px]"
      >
        <Link2 className="h-3 w-3 shrink-0" />
        {copyDone ? "COPIED!" : "COPY LINK"}
      </button>
      <button
        type="button"
        onClick={saveImage}
        disabled={picBusy}
        className="flex items-center gap-2 border-4 border-t-[#fef9c3] border-l-[#fef9c3] border-b-[#a16207] border-r-[#a16207] bg-[#facc15] px-3 py-2 font-[family-name:var(--font-press-start)] text-[7px] uppercase tracking-wide text-[#422006] shadow-[5px_5px_0_#000] active:translate-y-0.5 active:shadow-[2px_2px_0_#000] disabled:opacity-60 sm:text-[8px]"
      >
        {picBusy ? "…" : "SAVE PIC"}
      </button>
    </div>
  );
}

function InviteExperienceInner({ raw }: { raw: string | null }) {
  const data = useMemo(() => (raw ? decodeInviteParam(raw) : null), [raw]);
  const [bootFinished, setBootFinished] = useState(false);

  useEffect(() => {
    if (!data) return;
    const t = window.setTimeout(() => setBootFinished(true), 1900);
    return () => clearTimeout(t);
  }, [data]);

  const booting = Boolean(data) && !bootFinished;
  const videoId = data ? getYoutubeVideoId(data.youtubeUrl) : null;

  if (!raw) {
    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center bg-[#080810] px-6 text-center">
        <div className="game-scanlines absolute inset-0 opacity-20" />
        <p className="relative font-[family-name:var(--font-press-start)] text-[9px] text-[#ff4444]">
          ERROR 0x00D
        </p>
        <p className="relative mt-3 max-w-sm font-[family-name:var(--font-vt323)] text-lg text-[#c8ffc8]">
          Missing invite code. Return to title screen.
        </p>
        <Link
          href="/"
          className="relative mt-8 border-4 border-t-[#7dff7d] border-l-[#7dff7d] border-b-[#1a4d1a] border-r-[#1a4d1a] bg-[#00cc66] px-5 py-2 font-[family-name:var(--font-press-start)] text-[9px] text-[#0a1a0a] shadow-[5px_5px_0_#000]"
        >
          TITLE SCREEN
        </Link>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="relative flex min-h-[100dvh] flex-col items-center justify-center bg-[#1a0505] px-6 text-center">
        <div className="game-scanlines absolute inset-0 opacity-25" />
        <p className="relative font-[family-name:var(--font-press-start)] text-[10px] text-[#ff6666]">
          SAVE DATA CORRUPTED
        </p>
        <p className="relative mt-3 max-w-md font-[family-name:var(--font-vt323)] text-lg text-[#ffcccc]">
          This link can&apos;t be loaded. Try generating a new invite.
        </p>
        <Link
          href="/"
          className="relative mt-8 border-4 border-[#884444] bg-[#2a1515] px-5 py-2 font-[family-name:var(--font-press-start)] text-[9px] text-[#ffaaaa] shadow-[4px_4px_0_#000]"
        >
          RETRY
        </Link>
      </div>
    );
  }

  return (
    <>
      <AnimatePresence>{booting && <RetroLoader key="loader" />}</AnimatePresence>

      {!booting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.55 }}
        >
          <ThemedInvite data={data} />
        </motion.div>
      )}

      {!booting && (
        <>
          <ShareBar />
          {videoId ? (
            <YouTubeAudioPlayer
              videoId={videoId}
              videoUrl={data.youtubeUrl}
              variant="invite"
              autoplay
            />
          ) : null}
        </>
      )}
    </>
  );
}

export function InviteExperience() {
  const search = useSearchParams();
  const raw = search.get("d");
  return <InviteExperienceInner key={raw ?? ""} raw={raw} />;
}
