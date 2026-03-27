export type ThemeId = "back_to_90s" | "game_night" | "hey_barbie" | "summer_party";

/** Legacy IDs from earlier builds → current theme ids */
const LEGACY_THEME: Record<string, ThemeId> = {
  back90s: "back_to_90s",
  gamenight: "game_night",
  barbie: "hey_barbie",
  summer: "summer_party",
};

export type InviteData = {
  name: string;
  date: string;
  time: string;
  address: string;
  dresscode: string;
  theme: ThemeId;
  youtubeUrl: string;
};

export const THEME_OPTIONS: {
  id: ThemeId;
  label: string;
  tagline: string;
  emoji: string;
}[] = [
  {
    id: "back_to_90s",
    label: "Birthday Bash 🎂",
    tagline: "Balloons, cake & party vibes",
    emoji: "\uD83C\uDF82",
  },
  {
    id: "game_night",
    label: "Game Night 🕹️",
    tagline: "Gamers & retro gaming",
    emoji: "\uD83D\uDD79\uFE0F",
  },
  {
    id: "hey_barbie",
    label: "Hey Queen 👑",
    tagline: "Pink pixel palace",
    emoji: "\uD83D\uDC51",
  },
  {
    id: "summer_party",
    label: "Summer Party ☀️",
    tagline: "Beach & sunshine",
    emoji: "\u2600\uFE0F",
  },
];

export function getYoutubeVideoId(raw: string): string | null {
  const url = (raw || "").trim();
  if (!url) return null;
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") {
      const id = u.pathname.replace(/^\//, "").split("/")[0];
      return id || null;
    }
    const v = u.searchParams.get("v");
    if (v) return v;
    if (u.pathname.startsWith("/embed/")) {
      return u.pathname.split("/")[2] || null;
    }
    if (u.hostname.includes("youtube.com") && u.pathname.startsWith("/shorts/")) {
      return u.pathname.split("/")[2] || null;
    }
  } catch {
    return null;
  }
  return null;
}

export function encodeInvite(data: InviteData): string {
  const json = JSON.stringify(data);
  return btoa(unescape(encodeURIComponent(json)));
}

function normalizeTheme(raw: string): ThemeId | null {
  if (THEME_OPTIONS.some((t) => t.id === raw)) return raw as ThemeId;
  const mapped = LEGACY_THEME[raw];
  return mapped ?? null;
}

export function decodeInviteParam(d: string): InviteData | null {
  try {
    const json = decodeURIComponent(escape(atob(d)));
    const parsed = JSON.parse(json) as Partial<InviteData>;
    if (
      typeof parsed.name !== "string" ||
      typeof parsed.date !== "string" ||
      typeof parsed.time !== "string" ||
      typeof parsed.address !== "string" ||
      typeof parsed.dresscode !== "string" ||
      typeof parsed.theme !== "string"
    ) {
      return null;
    }
    const theme = normalizeTheme(parsed.theme);
    if (!theme) return null;
    return {
      name: parsed.name,
      date: parsed.date,
      time: parsed.time,
      address: parsed.address,
      dresscode: parsed.dresscode,
      theme,
      youtubeUrl:
        typeof parsed.youtubeUrl === "string" ? parsed.youtubeUrl.trim() : "",
    };
  } catch {
    return null;
  }
}

export function buildInviteHref(encoded: string, origin?: string): string {
  const base =
    typeof window !== "undefined" ? window.location.origin : origin ?? "";
  const q = encodeURIComponent(encoded);
  return `${base}/invite?d=${q}`;
}

export function googleMapsUrl(address: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export const HOME_PARTY_VIDEO_ID = "mIsnIt1p978";
