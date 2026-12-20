/** Converte un link YouTube/Vimeo (solo HTTPS) in URL di embed. Null se non valido. */
export function embedUrl(url: string | undefined): string | null {
  if (!url) return null;
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:") return null;

  const host = u.hostname.replace(/^www\./, "");
  const id = /^[A-Za-z0-9_-]{6,}$/;

  if (host === "youtube.com" || host === "m.youtube.com") {
    const v = u.searchParams.get("v");
    return v && id.test(v) ? `https://www.youtube-nocookie.com/embed/${v}` : null;
  }
  if (host === "youtu.be") {
    const v = u.pathname.slice(1);
    return id.test(v) ? `https://www.youtube-nocookie.com/embed/${v}` : null;
  }
  if (host === "vimeo.com") {
    const v = u.pathname.slice(1);
    return /^\d+$/.test(v) ? `https://player.vimeo.com/video/${v}` : null;
  }
  return null;
}
