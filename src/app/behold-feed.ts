import { cacheLife } from "next/cache";
import { fetchBeholdFeed, validFeedUrl, type InstagramPost } from "./behold-data";

let lastGood: { url: string; posts: InstagramPost[] } | undefined;

async function cachedFeed(url: string): Promise<InstagramPost[] | null> {
  "use cache: remote";
  cacheLife({ stale: 3600, revalidate: 21600, expire: 86400 });
  try {
    const posts = await fetchBeholdFeed(url);
    lastGood = { url, posts };
    return posts;
  } catch (error) {
    console.error("Instagram feed could not be refreshed:", error);
    return lastGood?.url === url ? lastGood.posts : null;
  }
}

export async function getInstagramPosts(): Promise<InstagramPost[] | null> {
  const configured = process.env.BEHOLD_FEED_URL?.trim();
  if (!configured) {
    console.warn("BEHOLD_FEED_URL is not configured; using manual Instagram images.");
    return null;
  }
  const url = validFeedUrl(configured);
  if (!url) {
    console.error("BEHOLD_FEED_URL must be an HTTPS Behold feed URL.");
    return null;
  }
  return cachedFeed(url);
}
