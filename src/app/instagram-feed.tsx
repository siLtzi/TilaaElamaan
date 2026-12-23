import { Suspense } from "react";
import { stegaClean } from "@sanity/client/stega";
import { imageUrl, isUsableImage } from "@/sanity/image-url";
import type { HomePageContent } from "@/sanity/types";
import { instagramUrl } from "./behold-data";
import { getInstagramPosts } from "./behold-feed";
import { InstagramImage } from "./instagram-image";

type InstagramContent = HomePageContent["instagram"];
type FeedImage = { key: string; src: string; alt: string; href: string | null; fallback?: { src: string; alt: string } };

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function Images({ images }: { images: FeedImage[] }) {
  return images.map(({ key, src, alt, href, fallback }) => {
    const picture = (
      <>
        <span className="instagram-image-visual"><InstagramImage src={src} alt={alt} fallback={fallback} /></span>
        {href && <span className="instagram-overlay"><InstagramIcon /></span>}
      </>
    );
    return (
      <div className="instagram-image" key={key}>
        {href ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${alt} – avautuu uudessa välilehdessä`}>{picture}</a> : picture}
      </div>
    );
  });
}

async function AutomaticImages({ manual }: { manual: FeedImage[] }) {
  const posts = await getInstagramPosts();
  const images = posts?.map((post, index) => ({
    key: post.id,
    src: post.imageUrl,
    alt: post.alt,
    href: post.permalink,
    fallback: manual[index] && { src: manual[index].src, alt: manual[index].alt },
  })) ?? manual;
  return <Images images={images} />;
}

export function InstagramFeed({ content }: { content: InstagramContent }) {
  if (content.enabled === false) return null;
  const profile = instagramUrl(stegaClean(content.profileUrl));
  const manual = (content.images ?? []).flatMap(({ image, _key }, index): FeedImage[] => {
    if (!isUsableImage(image)) {
      console.warn("Missing or incomplete manual Instagram image.");
      return [];
    }
    return [{ key: _key || String(index), src: imageUrl(image, 640, 640), alt: image.alt || "Instagram-kuva", href: profile }];
  }).slice(0, 6);
  const automatic = stegaClean(content.source) === "automatic";

  return (
    <section className="instagram" aria-labelledby="instagram-title">
      <div className="wrap">
        <div className="instagram-head">
          <h2 id="instagram-title">{content.title}</h2>
          <p>{content.note}</p>
        </div>
        <div className="instagram-grid">
          {automatic ? (
            <Suspense fallback={Array.from({ length: 6 }, (_, index) => <div className="instagram-placeholder" key={index} aria-hidden="true" />)}>
              <AutomaticImages manual={manual} />
            </Suspense>
          ) : <Images images={manual} />}
        </div>
        {profile && <a className="text-link instagram-profile" href={profile} target="_blank" rel="noopener noreferrer">{content.linkText || "Seuraa Instagramissa"}</a>}
      </div>
    </section>
  );
}
