import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import fs from "node:fs";
import path from "node:path";
import Module, { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import React from "react";
import { renderToReadableStream } from "react-dom/server";

const load = createRequire(import.meta.url);
const directory = path.dirname(fileURLToPath(import.meta.url));

process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "testproject";
process.env.NEXT_PUBLIC_SANITY_DATASET = "production";

const originalLoad = Module._load;
Module._load = function (id, parent, isMain) {
  if (id.startsWith("@/")) id = path.join(directory, "..", "src", id.slice(2));
  if (id === "next/cache") return { cacheLife() {} };
  if (id === "next/image") return { __esModule: true, default: ({ src, alt }) => React.createElement("img", { src, alt }) };
  return originalLoad.call(this, id, parent, isMain);
};
for (const extension of [".ts", ".tsx"]) {
  load.extensions[extension] = (module, filename) => {
    const source = fs.readFileSync(filename, "utf8");
    const output = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } });
    module._compile(output.outputText, filename);
  };
}
const { InstagramFeed } = load("../src/app/instagram-feed.tsx");
const originalFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = originalFetch;
  delete process.env.BEHOLD_FEED_URL;
});

const content = {
  title: "Instagram",
  note: "Kuvia",
  source: "automatic",
  profileUrl: "https://www.instagram.com/example/",
  images: [{ _key: "manual", image: { _type: "image", asset: { _ref: "image-abcd-100x100-jpg" }, alt: "Varakuva" } }],
};
const post = {
  id: "1",
  timestamp: "2026-01-01T12:00:00Z",
  mediaType: "VIDEO",
  permalink: "https://www.instagram.com/reel/123/",
  sizes: { medium: { mediaUrl: "https://behold.pictures/test/medium.webp", width: 700, height: 700 } },
};

async function render(value = content) {
  const stream = await renderToReadableStream(React.createElement(InstagramFeed, { content: value }));
  await stream.allReady;
  return new Response(stream).text();
}

test("disabled section and manual mode do not request Behold", async () => {
  globalThis.fetch = async () => { throw new Error("unexpected request"); };
  assert.equal(await render({ ...content, enabled: false }), "");
  const html = await render({ ...content, source: "manual" });
  assert.match(html, /Varakuva/);
  assert.match(html, /instagram\.com\/example/);
});

test("missing configuration and API errors use manual images", async () => {
  assert.match(await render(), /Varakuva/);
  process.env.BEHOLD_FEED_URL = "https://feeds.behold.so/errorfeed";
  globalThis.fetch = async () => new Response("", { status: 429 });
  assert.match(await render(), /Varakuva/);
});

test("automatic posts link to Instagram and a failed refresh retains available data", async () => {
  process.env.BEHOLD_FEED_URL = "https://feeds.behold.so/goodfeed";
  globalThis.fetch = async () => new Response(JSON.stringify({ posts: [post] }));
  const success = await render();
  assert.match(success, /behold\.pictures/);
  assert.match(success, /instagram\.com\/reel\/123/);
  assert.match(success, /noopener noreferrer/);
  globalThis.fetch = async () => new Response("", { status: 429 });
  assert.match(await render(), /behold\.pictures/);
});
