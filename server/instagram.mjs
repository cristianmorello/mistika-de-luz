const headers = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control":
    "public, max-age=60, s-maxage=900, stale-while-revalidate=3600",
  "X-Content-Type-Options": "nosniff",
};

function publicResponse(posts = [], source = "selection") {
  return new Response(JSON.stringify({ posts, source }), { headers });
}

export function normalizeMedia(media) {
  if (!media || typeof media !== "object") return null;
  const image =
    media.media_type === "VIDEO" ? media.thumbnail_url : media.media_url;
  if (
    typeof image !== "string" ||
    typeof media.permalink !== "string" ||
    typeof media.id !== "string"
  )
    return null;
  try {
    const permalink = new URL(media.permalink);
    if (
      permalink.protocol !== "https:" ||
      !["www.instagram.com", "instagram.com"].includes(permalink.hostname) ||
      new URL(image).protocol !== "https:"
    )
      return null;
  } catch {
    return null;
  }
  return {
    id: media.id,
    caption:
      typeof media.caption === "string"
        ? media.caption.slice(0, 2200)
        : "Novedades de Mistika de Luz",
    permalink: media.permalink,
    image,
    timestamp: media.timestamp,
    mediaType: media.media_type,
  };
}

export async function instagramResponse(env = {}, fetchImplementation = fetch) {
  if (!env.INSTAGRAM_ACCESS_TOKEN || !env.INSTAGRAM_USER_ID)
    return publicResponse();
  const version = /^v\d+\.\d+$/.test(env.INSTAGRAM_API_VERSION || "")
    ? env.INSTAGRAM_API_VERSION
    : "v27.0";
  if (!/^\d+$/.test(env.INSTAGRAM_USER_ID)) return publicResponse();
  const url = new URL(
    `https://graph.instagram.com/${version}/${env.INSTAGRAM_USER_ID}/media`,
  );
  url.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
  );
  url.searchParams.set("limit", "6");
  try {
    const response = await fetchImplementation(url, {
      headers: { Authorization: `Bearer ${env.INSTAGRAM_ACCESS_TOKEN}` },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return publicResponse([], "unavailable");
    const body = await response.json();
    if (!Array.isArray(body.data)) return publicResponse([], "unavailable");
    const posts = body.data
      .map(normalizeMedia)
      .filter(Boolean)
      .sort((a, b) => (b.timestamp || "").localeCompare(a.timestamp || ""))
      .slice(0, 6);
    return publicResponse(posts, "instagram");
  } catch {
    return publicResponse([], "unavailable");
  }
}
