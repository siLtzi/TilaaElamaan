import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { fetchBeholdFeed, instagramUrl, parseBeholdFeed, validFeedUrl } from "../src/app/behold-data.ts";

const originalFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = originalFetch; });

function post(id, mediaType = "IMAGE") {
  return {
    id,
    timestamp: `2026-01-0${id}T12:00:00Z`,
    permalink: `https://www.instagram.com/p/${id}/`,
    mediaType,
    sizes: { medium: { mediaUrl: `https://behold.pictures/feed/${id}/medium.webp`, width: 700, height: 700 } },
    altText: `Kuva ${id}`,
  };
}

test("validates and orders image, video, reel and carousel previews", () => {
  const posts = [post("1"), post("2", "VIDEO"), { ...post("3", "VIDEO"), isReel: true }, post("4", "CAROUSEL_ALBUM")];
  const result = parseBeholdFeed({ posts });
  assert.deepEqual(result.map((item) => item.id), ["4", "3", "2", "1"]);
  assert.match(result[1].imageUrl, /medium\.webp$/);
  assert.equal(result[1].alt, "Kuva 3");
});

test("rejects malformed or unsafe entries and handles missing alt", () => {
  const good = { ...post("1"), altText: null };
  const invalid = { ...post("2"), sizes: { medium: { mediaUrl: "https://evil.example/x", width: 10, height: 10 } } };
  assert.deepEqual(parseBeholdFeed({ posts: [invalid, good] }).map((item) => item.alt), ["Instagram-julkaisu"]);
  assert.throws(() => parseBeholdFeed({ posts: [invalid] }));
  assert.throws(() => parseBeholdFeed({ posts: null }));
  assert.equal(validFeedUrl("https://feeds.behold.so/abc"), "https://feeds.behold.so/abc");
  assert.equal(validFeedUrl("https://feeds.behold.so.evil.example/abc"), null);
  assert.equal(instagramUrl("https://instagram.com.evil.example/"), null);
});

test("fetch handles successful JSON, HTTP errors, empty lists and timeouts", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ posts: [post("1")] }));
  assert.equal((await fetchBeholdFeed("https://feeds.behold.so/test")).length, 1);
  globalThis.fetch = async () => new Response("", { status: 429 });
  await assert.rejects(fetchBeholdFeed("https://feeds.behold.so/test"), /429/);
  globalThis.fetch = async () => new Response(JSON.stringify({ posts: [] }));
  await assert.rejects(fetchBeholdFeed("https://feeds.behold.so/test"), /no usable posts/);
  globalThis.fetch = async () => { throw new DOMException("Timed out", "TimeoutError"); };
  await assert.rejects(fetchBeholdFeed("https://feeds.behold.so/test"), /Timed out/);
});
