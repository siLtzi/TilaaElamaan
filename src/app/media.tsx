import Image from "next/image";
import { comparisonImageUrl, imageUrl, isUsableImage } from "@/sanity/image-url";
import type { SanityImage } from "@/sanity/types";

type Shape = "arch" | "oval" | "circle" | "soft";

export function Media({ image, shape, sizes, className = "", preload, contain = false }: {
  image: SanityImage | null | undefined;
  shape: Shape;
  sizes: string;
  className?: string;
  preload?: boolean;
  contain?: boolean;
}) {
  const [width, height] = shape === "circle" || shape === "oval" ? [900, 900] : [1000, 1400];
  const usable = isUsableImage(image);

  if (!usable) console.warn(`Missing or incomplete Sanity image for ${className || shape}.`);

  return (
    <figure className={`media media-${shape}${contain ? " media-contain" : ""} ${className}`} data-media>
      <div className="media-inner" data-parallax={contain ? undefined : ""}>
        {usable && <Image src={contain ? comparisonImageUrl(image) : imageUrl(image, width, height)} alt={image.alt || ""} fill sizes={sizes} preload={preload} />}
      </div>
    </figure>
  );
}

export function HeadingLines({ text }: { text: string }) {
  return (
    <>
      {text.split(/\r?\n/).filter(Boolean).map((line, index) => (
        <span className="line" key={`${index}-${line}`}>
          <span>{line}</span>
        </span>
      ))}
    </>
  );
}
