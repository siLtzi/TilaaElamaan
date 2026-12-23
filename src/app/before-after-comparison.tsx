import Image from "next/image";
import { comparisonImageUrl, isUsableImage } from "@/sanity/image-url";
import type { BeforeAfterItem, SanityImage } from "@/sanity/types";

function ComparisonImage({ image, label }: { image?: SanityImage; label: string }) {
  const usable = isUsableImage(image);
  if (!usable) console.warn(`Missing or incomplete Sanity comparison image: ${label}.`);

  return (
    <figure className="comparison-figure">
      <div className="comparison-image">
        {usable && (
          <Image
            src={comparisonImageUrl(image)}
            alt={image.alt || ""}
            fill
            sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1536px) 46vw, 708px"
          />
        )}
      </div>
      <figcaption className="label">{label}</figcaption>
    </figure>
  );
}

export function BeforeAfterComparison({ item }: { item: BeforeAfterItem }) {
  return (
    <article className="comparison">
      {item.title && <h3>{item.title}</h3>}
      {item.description && <p>{item.description}</p>}
      <div className="comparison-images">
        <ComparisonImage image={item.beforeImage} label="Ennen" />
        <ComparisonImage image={item.afterImage} label="Jälkeen" />
      </div>
    </article>
  );
}
