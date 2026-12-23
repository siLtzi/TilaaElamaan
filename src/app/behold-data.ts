type BeholdSize = { mediaUrl: string; width: number; height: number };
type BeholdPost = {
  id: string;
  timestamp: string;
  permalink: string;
  mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  isReel?: boolean;
  altText?: string | null;
  sizes: { medium?: BeholdSize; small?: BeholdSize; large?: BeholdSize; full?: BeholdSize };
};
type BeholdFeed = { posts: BeholdPost[] };

export type InstagramPost = {
  id: string;
  imageUrl: string;
  permalink: string;
  alt: string;
  timestamp: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function httpsUrl(value: unknown, hosts: string[]): string | null {
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password && !url.port && hosts.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
}

export function instagramUrl(value: unknown): string | null {
  return httpsUrl(value, ["instagram.com", "www.instagram.com"]);
}

export function validFeedUrl(value: string): string | null {
  const url = httpsUrl(value, ["feeds.behold.so"]);
  if (!url) return null;
  const parsed = new URL(url);
  return /^\/[a-zA-Z0-9_-]+$/.test(parsed.pathname) && !parsed.search && !parsed.hash ? url : null;
}

export function parseBeholdFeed(value: unknown): InstagramPost[] {
  if (!isRecord(value) || !Array.isArray(value.posts)) throw new Error("Behold response is missing its posts array.");
  const posts: InstagramPost[] = [];
  for (const post of value.posts as unknown[]) {
    if (!isRecord(post) || typeof post.id !== "string" || !post.id || typeof post.timestamp !== "string" || !Number.isFinite(Date.parse(post.timestamp)) ||
        !["IMAGE", "VIDEO", "CAROUSEL_ALBUM"].includes(String(post.mediaType)) || !isRecord(post.sizes)) continue;
    const permalink = instagramUrl(post.permalink);
    const size = [post.sizes.medium, post.sizes.small, post.sizes.large, post.sizes.full].find((item) =>
      isRecord(item) && typeof item.width === "number" && item.width > 0 && typeof item.height === "number" && item.height > 0 &&
      httpsUrl(item.mediaUrl, ["behold.pictures", "cdn.behold.pictures"]),
    );
    if (!permalink || !isRecord(size)) continue;
    const imageUrl = httpsUrl(size.mediaUrl, ["behold.pictures", "cdn.behold.pictures"]);
    if (!imageUrl) continue;
    const alt = typeof post.altText === "string" && post.altText.trim() ? post.altText.trim() : "Instagram-julkaisu";
    posts.push({ id: post.id, timestamp: post.timestamp, permalink, imageUrl, alt });
  }
  if (!posts.length) throw new Error("Behold response contains no usable posts.");
  return posts.sort((a, b) => Date.parse(b.timestamp) - Date.parse(a.timestamp)).slice(0, 6);
}

export async function fetchBeholdFeed(feedUrl: string): Promise<InstagramPost[]> {
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(5000), redirect: "error", cache: "no-store" });
  if (!response.ok) throw new Error(`Behold request failed with HTTP ${response.status}.`);
  const data: unknown = await response.json();
  return parseBeholdFeed(data);
}

// Documents the subset of Behold's JSON fields consumed by this integration.
export type { BeholdFeed };
