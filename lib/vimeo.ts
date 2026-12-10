import { cacheLife } from "next/cache";

/**
 * Vimeo's own thumbnail for a video, from the public oEmbed endpoint.
 * Cached for an hour so the cover follows any thumbnail change made on Vimeo.
 * Returns null when Vimeo can't be reached or the video isn't embeddable
 * (callers fall back to a local image).
 */
export async function getVimeoThumbnail(id: string, width = 1920): Promise<string | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 3600, expire: 86400 });
  try {
    const url = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(`https://vimeo.com/${id}`)}&width=${width}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data: unknown = await res.json();
    const thumb = (data as { thumbnail_url?: unknown }).thumbnail_url;
    return typeof thumb === "string" && thumb.startsWith("https://") ? thumb : null;
  } catch {
    return null;
  }
}
