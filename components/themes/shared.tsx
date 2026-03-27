import type { InviteData } from "@/lib/invite";
import type { FieldKey } from "@/lib/theme-labels";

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

export function getFieldValue(data: InviteData, key: FieldKey): string {
  switch (key) {
    case "name":
      return data.name;
    case "when":
      return formatWhen(data.date, data.time);
    case "where":
      return data.address;
    case "dresscode":
      return data.dresscode;
    default:
      return "";
  }
}
