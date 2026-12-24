/**
 * Thumbnails for projects: a project's own image, or the video thumbnail of
 * the YouTube link it points to.
 */

const youtubeHosts = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

/** The 11-character video ID in a YouTube watch, Shorts, embed, or youtu.be link. */
export function youtubeVideoId(url: string | undefined): string | undefined {
  if (!url) return undefined;

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return undefined;
  }
  if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
    return undefined;
  }

  const host = parsed.hostname.toLowerCase();
  let id: string | null | undefined;
  if (youtubeHosts.has(host)) {
    const [, section, value] = parsed.pathname.split("/");
    if (parsed.pathname === "/watch") {
      id = parsed.searchParams.get("v");
    } else if (
      section === "shorts" ||
      section === "embed" ||
      section === "live"
    ) {
      id = value;
    }
  } else if (host === "youtu.be" || host === "www.youtu.be") {
    id = parsed.pathname.split("/")[1];
  }

  return id && /^[\w-]{11}$/.test(id) ? id : undefined;
}

/** The largest YouTube thumbnail for a video link, if the link is one. */
export function youtubeThumbnail(url: string | undefined): string | undefined {
  const id = youtubeVideoId(url);
  return id ? `https://i.ytimg.com/vi/${id}/maxresdefault.jpg` : undefined;
}

/**
 * Candidate thumbnails for a project, in order. Its own `thumbnail` wins;
 * otherwise the live link's YouTube video gives its image, then the smaller
 * image YouTube always keeps. Empty when there is no image to show.
 */
export function projectThumbnails(project: {
  thumbnail?: string;
  links: { live?: string };
}): string[] {
  const primary = project.thumbnail ?? youtubeThumbnail(project.links.live);
  if (!primary) return [];
  if (primary.endsWith("/maxresdefault.jpg")) {
    return [primary, primary.replace(/maxresdefault\.jpg$/, "hqdefault.jpg")];
  }
  return [primary];
}
