import Image from "next/image";
import { imageUrl } from "@/sanity/image-url";
import type { SanityImage } from "@/sanity/types";

type Shape = "arch" | "oval" | "circle" | "soft";

export function Media({ image, shape, sizes, className = "", preload }: {
  image: SanityImage;
  shape: Shape;
  sizes: string;
  className?: string;
  preload?: boolean;
}) {
  const [width, height] = shape === "circle" || shape === "oval" ? [900, 900] : [1000, 1400];

  return (
    <figure className={`media media-${shape} ${className}`} data-media>
      <div className="media-inner" data-parallax>
        <Image src={imageUrl(image, width, height)} alt={image.alt} fill sizes={sizes} preload={preload} />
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
