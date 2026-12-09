import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder(client);

export function imageUrl(image: SanityImage, width: number, height: number) {
  return builder.image(image).width(width).height(height).fit("crop").auto("format").url();
}
