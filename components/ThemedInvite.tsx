"use client";

import type { InviteData } from "@/lib/invite";
import { BackTo90sTheme } from "@/components/themes/back-to-90s";
import { GameNightTheme } from "@/components/themes/game-night";
import { HeyBarbieTheme } from "@/components/themes/hey-barbie";
import { SummerPartyTheme } from "@/components/themes/summer-party";

export function ThemedInvite({ data }: { data: InviteData }) {
  switch (data.theme) {
    case "game_night":
      return <GameNightTheme data={data} />;
    case "hey_barbie":
      return <HeyBarbieTheme data={data} />;
    case "summer_party":
      return <SummerPartyTheme data={data} />;
    case "back_to_90s":
    default:
      return <BackTo90sTheme data={data} />;
  }
}
