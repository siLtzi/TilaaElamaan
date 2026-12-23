import { createImageUrlBuilder } from "@sanity/image-url";
import { client } from "./client";
import type { SanityImage } from "./types";

const builder = createImageUrlBuilder(client);

export function imageUrl(image: SanityImage, width: number, height: number) {
  return builder.image(image).width(width).height(height).fit("crop").auto("format").url();
}

export function isUsableImage(image: SanityImage | null | undefined): image is SanityImage {
  return typeof image?.asset?._ref === "string"
    && /^image-[a-f0-9]+-\d+x\d+-[a-z0-9]+$/i.test(image.asset._ref);
}

export function comparisonImageUrl(image: SanityImage) {
  return builder.image(image).width(1200).fit("max").auto("format").url();
}
