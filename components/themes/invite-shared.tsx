import type { InviteData } from "@/lib/invite";
import { googleMapsUrl } from "@/lib/invite";

export function formatWhen(date: string, time: string) {
  let day = date;
  try {
    day = new Intl.DateTimeFormat(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(`${date}T12:00:00`));
  } catch {
    /* keep raw */
  }
  return `${day} · ${time}`;
}

export function mapsHref(data: InviteData) {
  return googleMapsUrl(data.address);
}
