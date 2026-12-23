import { defineLive, type StrictDefinedFetchType } from "next-sanity/live";
import { cacheLife } from "next/cache";
import { client } from "./client";

const readToken = process.env.SANITY_API_READ_TOKEN;

export const { sanityFetch, SanityLive } = defineLive({
  client,
  serverToken: readToken,
  browserToken: readToken,
  strict: true,
});

export const cachedSanity: StrictDefinedFetchType = async (options) => {
  "use cache";
  // Time-based revalidation also covers browsers where Sanity Live cannot connect.
  cacheLife({ stale: 30, revalidate: 60, expire: 300 });
  return sanityFetch(options);
};
