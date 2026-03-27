export async function fetchYoutubeTitle(videoUrl: string): Promise<string | null> {
  const trimmed = videoUrl.trim();
  if (!trimmed) return null;
  try {
    const u = new URL(
      "https://www.youtube.com/oembed?" +
        new URLSearchParams({
          url: trimmed,
          format: "json",
        }).toString()
    );
    const res = await fetch(u.toString());
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string };
    return typeof data.title === "string" ? data.title : null;
  } catch {
    return null;
  }
}
