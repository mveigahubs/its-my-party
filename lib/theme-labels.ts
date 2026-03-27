import type { ThemeId } from "@/lib/invite";

export type FieldKey = "name" | "when" | "where" | "dresscode";

export type FieldRow = { key: FieldKey; label: string };

export const THEME_FIELDS: Record<ThemeId, FieldRow[]> = {
  back_to_90s: [
    { key: "name", label: "Birthday star 🎁" },
    { key: "when", label: "Party time 🎈" },
    { key: "where", label: "Where 🎂" },
    { key: "dresscode", label: "Dress code ✨" },
  ],
  game_night: [
    { key: "name", label: "PLAYER 1 (Host) 👾" },
    { key: "when", label: "LEVEL DATE (When) 📅" },
    { key: "where", label: "SPAWN POINT (Where) 📍" },
    { key: "dresscode", label: "CHARACTER SKIN (Dress Code) 👾" },
  ],
  hey_barbie: [
    { key: "name", label: "Queen / Host" },
    { key: "when", label: "CROWN NIGHT (When) 💕" },
    { key: "where", label: "PALACE / VENUE (Where) 🏰" },
    { key: "dresscode", label: "RUNWAY LOOK (Dress) ✨" },
  ],
  summer_party: [
    { key: "name", label: "Host 🏄" },
    { key: "when", label: "Date & time ☀️" },
    { key: "where", label: "Where to meet 🌊" },
    { key: "dresscode", label: "What to wear 👙" },
  ],
};
