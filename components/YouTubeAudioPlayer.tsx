"use client";

import { Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { IMP_AFTER_CAPTURE, IMP_BEFORE_CAPTURE } from "@/lib/download-invite";
import { fetchYoutubeTitle } from "@/lib/youtube-title";

type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  getPlayerState: () => number;
  destroy: () => void;
  mute?: () => void;
  unMute?: () => void;
  setVolume?: (n: number) => void;
};

const PLAYING = 1;
const BUFFERING = 3;

function loadYoutubeApi(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const w = window as unknown as {
    YT?: { Player: new (el: HTMLElement, cfg: unknown) => YTPlayer };
    onYouTubeIframeAPIReady?: () => void;
  };
  if (w.YT?.Player) return Promise.resolve();

  return new Promise((resolve) => {
    const finish = () => resolve();
    const prior = w.onYouTubeIframeAPIReady;
    w.onYouTubeIframeAPIReady = () => {
      prior?.();
      finish();
    };
    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    } else {
      const start = Date.now();
      const id = window.setInterval(() => {
        if (w.YT?.Player) {
          window.clearInterval(id);
          finish();
        } else if (Date.now() - start > 10000) {
          window.clearInterval(id);
          finish();
        }
      }, 30);
    }
  });
}

type Props = {
  videoId: string;
  videoUrl?: string;
  autoplay?: boolean;
  variant?: "creator" | "invite";
};

export function YouTubeAudioPlayer({
  videoId,
  videoUrl,
  autoplay = true,
  variant = "creator",
}: Props) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const captureGuardUntilRef = useRef(0);
  const [title, setTitle] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const url = videoUrl?.trim() || `https://www.youtube.com/watch?v=${videoId}`;
    fetchYoutubeTitle(url).then((t) => {
      if (!cancelled) setTitle(t);
    });
    return () => {
      cancelled = true;
    };
  }, [videoId, videoUrl]);

  useEffect(() => {
    let destroyed = false;
    let blockTimer: ReturnType<typeof setTimeout> | undefined;

    const boot = async () => {
      await loadYoutubeApi();
      if (destroyed || !hostRef.current) return;
      const w = window as unknown as {
        YT: { Player: new (el: HTMLElement, cfg: unknown) => YTPlayer };
      };
      playerRef.current = new w.YT.Player(hostRef.current, {
        videoId,
        width: "1",
        height: "1",
        playerVars: {
          autoplay: autoplay ? 1 : 0,
          controls: 0,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (e: { target: YTPlayer }) => {
            setReady(true);
            if (autoplay) {
              e.target.playVideo();
              blockTimer = setTimeout(() => {
                const s = e.target.getPlayerState();
                if (s !== PLAYING && s !== BUFFERING) setBlocked(true);
              }, 700);
            }
          },
          onStateChange: (e: { data: number; target: YTPlayer }) => {
            if (e.data === PLAYING) {
              if (Date.now() < captureGuardUntilRef.current) {
                e.target.pauseVideo();
                return;
              }
              setPlaying(true);
              setBlocked(false);
              if (blockTimer) clearTimeout(blockTimer);
            } else if (e.data === 2) {
              setPlaying(false);
            }
          },
        },
      });
    };

    void boot();
    return () => {
      destroyed = true;
      if (blockTimer) clearTimeout(blockTimer);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, [videoId, autoplay]);

  const toggle = useCallback(() => {
    const p = playerRef.current;
    if (!p || !ready) return;
    setBlocked(false);
    const s = p.getPlayerState();
    if (s === PLAYING) p.pauseVideo();
    else p.playVideo();
  }, [ready]);

  useEffect(() => {
    const onBeforeCapture = () => {
      captureGuardUntilRef.current = Date.now() + 3500;
      try {
        const p = playerRef.current;
        if (!p) return;
        p.pauseVideo();
        p.mute?.();
      } catch {
        /* ignore */
      }
    };
    const onAfterCapture = () => {
      captureGuardUntilRef.current = 0;
      try {
        const p = playerRef.current;
        if (!p) return;
        p.unMute?.();
        p.setVolume?.(100);
      } catch {
        /* ignore */
      }
    };
    window.addEventListener(IMP_BEFORE_CAPTURE, onBeforeCapture);
    window.addEventListener(IMP_AFTER_CAPTURE, onAfterCapture);
    return () => {
      window.removeEventListener(IMP_BEFORE_CAPTURE, onBeforeCapture);
      window.removeEventListener(IMP_AFTER_CAPTURE, onAfterCapture);
    };
  }, []);

  const isCreator = variant === "creator";
  const accent = isCreator ? "#ec4899" : "#39ff14";
  const positionClass =
    variant === "invite" ? "top-4 left-4 z-[70]" : "bottom-4 right-4 z-[100]";

  const shellClass = isCreator
    ? "border-4 border-t-[#fef9c3] border-l-[#fef9c3] border-b-[#ec4899] border-r-[#ec4899] bg-linear-to-br from-[#fffbeb] via-[#fce7f3] to-[#cffafe] text-[#5b21b6] shadow-[5px_5px_0_#f472b6]"
    : "border-4 border-t-[#6a6a7a] border-l-[#6a6a7a] border-b-[#1a1a1a] border-r-[#1a1a1a] bg-[#0d0d12] text-[#c8ffc8] shadow-[6px_6px_0_#000]";

  const shellStyle = isCreator
    ? undefined
    : ({ boxShadow: `6px 6px 0 #000, 0 0 0 2px ${accent}44` } as const);

  const bgmStripeClass = isCreator
    ? "bg-linear-to-b from-[#fde047] via-[#f472b6] to-[#38bdf8] text-[#431407] shadow-[2px_0_0_rgba(255,255,255,0.9)]"
    : "";

  const bgmStripeStyle = isCreator
    ? undefined
    : ({ background: `linear-gradient(180deg, ${accent}, #00aa55)` } as const);

  const labelClass = isCreator
    ? "tracking-wide text-[#be185d]"
    : "uppercase tracking-wide text-[#ffff00]";

  const titleClass = isCreator ? "text-[#6d28d9]" : "text-[#c8ffc8]";

  const dividerClass = isCreator ? "border-l-2 border-[#f9a8d4]" : "border-l-2 border-[#2a2a3a]";

  const playBlockClass = blocked
    ? isCreator
      ? `shrink-0 ${dividerClass} bg-[#fef08a] px-2 font-[family-name:var(--font-press-start)] text-[7px] uppercase text-[#be185d] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:bg-[#fde047]`
      : "shrink-0 border-l-2 border-[#2a2a3a] bg-[#1a2e1a] px-2 font-[family-name:var(--font-press-start)] text-[7px] uppercase text-[#00ff88] hover:bg-[#243824]"
    : "";

  const playIconClass = !blocked
    ? isCreator
      ? `flex h-12 w-12 shrink-0 items-center justify-center ${dividerClass} bg-[#fef9c3] text-[#db2777] shadow-[inset_0_2px_0_rgba(255,255,255,0.9)] hover:bg-[#fde68a] disabled:opacity-40`
      : "flex h-12 w-12 shrink-0 items-center justify-center border-l-2 border-[#2a2a3a] bg-[#1a1a24] hover:bg-[#252530] disabled:opacity-40"
    : "";

  return (
    <>
      <div
        className="pointer-events-none fixed -left-[9999px] top-0 h-px w-px overflow-hidden opacity-0"
        aria-hidden
      >
        <div ref={hostRef} />
      </div>
      <div
        className={`fixed flex max-w-[min(100vw-2rem,280px)] items-stretch gap-0 ${shellClass} ${positionClass}`}
        role="region"
        aria-label="Background music"
        style={shellStyle}
      >
        <div
          className={`flex w-9 shrink-0 items-center justify-center font-[family-name:var(--font-nunito)] text-[9px] font-extrabold leading-tight ${isCreator ? `${bgmStripeClass}` : "text-black"}`}
          style={bgmStripeStyle}
        >
          BGM
        </div>
        <div className="min-w-0 flex-1 px-2 py-2">
          <p className={`truncate font-[family-name:var(--font-nunito)] text-[10px] font-bold ${labelClass}`}>
            {isCreator ? "Party mix" : "Play my fav song"}
          </p>
          <p className={`truncate font-[family-name:var(--font-nunito)] text-sm font-semibold ${titleClass}`}>
            {title ?? "TRACK 01 · PARTY"}
          </p>
        </div>
        {blocked ? (
          <button type="button" onClick={toggle} className={playBlockClass}>
            ▶ PLAY
          </button>
        ) : (
          <button
            type="button"
            onClick={toggle}
            disabled={!ready}
            className={playIconClass}
            style={!isCreator ? { color: accent } : undefined}
            aria-label={playing ? "Pause music" : "Play music"}
          >
            {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
          </button>
        )}
      </div>
    </>
  );
}
