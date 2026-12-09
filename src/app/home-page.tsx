import Image from "next/image";
import Link from "next/link";
import { stegaClean } from "@sanity/client/stega";
import type { CSSProperties } from "react";
import { ContactForm } from "./contact-form";
import { HeadingLines, Media } from "./media";
import { PageFrame } from "./page-frame";
import { PriceDock } from "./price-dock";
import { imageUrl } from "@/sanity/image-url";
import type { HomePageContent } from "@/sanity/types";

function LogoMark({ id, src, alt }: { id: string; src: string; alt: string }) {
  const logo = stegaClean(src);

  return (
    <svg className="logo-mark" viewBox="0 0 1600 586" role="img" aria-label={alt}>
      <defs>
        <mask id={`${id}-name`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="586">
          <rect x="0" y="0" width="1600" height="330" fill="white" />
        </mask>
        <mask id={`${id}-rest`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="586">
          <rect className="logo-rule" x="0" y="360" width="1600" height="70" fill="white" />
          <rect className="logo-subtitle" x="0" y="480" width="1600" height="106" fill="white" />
        </mask>
      </defs>
      <g mask={`url(#${id}-name)`}>
        <image className="logo-name" href={logo} width="1600" height="586" />
      </g>
      <image href={logo} width="1600" height="586" mask={`url(#${id}-rest)`} />
    </svg>
  );
}

export function HomePage({ content, email, isDraft }: {
  content: HomePageContent;
  email?: string;
  isDraft: boolean;
}) {
  return (
    <PageFrame
      content={content}
      tagline={content.hero.title}
      isDraft={isDraft}
      intro={(
        <div className="loader" aria-hidden="true">
          <div className="loader-logo">
            <LogoMark id="loader-logo" src={content.navigation.loaderLogoUrl} alt={content.navigation.brandName} />
          </div>
        </div>
      )}
    >
        <PriceDock label={content.navigation.priceDockLabel} />
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="hero-title" id="hero-title">
                <HeadingLines text={content.hero.title} />
              </h1>
              <div className="hero-foot">
                <p>{content.hero.intro}</p>
                <div className="hero-actions">
                  <Link className="button" href="/palvelut">
                    <span>{content.hero.primaryButton}</span>
                    <span className="button-icon" aria-hidden="true">→</span>
                  </Link>
                  <a className="text-link" href="#ajatus">{content.hero.secondaryButton}</a>
                </div>
              </div>
            </div>

            <div className="hero-art">
              <div className="hero-ring" aria-hidden="true" />
              <div className="hero-piece hero-piece-arch" data-depth="0.5">
                <Media image={content.hero.mainImage} shape="arch" sizes="(max-width: 900px) 78vw, 36vw" preload />
              </div>
              <div className="hero-piece hero-piece-circle" data-depth="0.9">
                <Media image={content.hero.smallImage} shape="circle" sizes="(max-width: 900px) 44vw, 18vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="manifesto" id="ajatus" aria-label={content.navigation.ideaLink}>
          <div className="wrap manifesto-inner">
            <span className="hairline" data-line aria-hidden="true" />
            <p className="manifesto-text" data-words>{content.manifesto.quote}</p>
            <p className="manifesto-note" data-reveal>{content.manifesto.note}</p>
          </div>
        </section>

        <section className="pillars" aria-labelledby="pillars-title">
          <div className="wrap">
            <h2 id="pillars-title" className="section-title center">{content.pillars.title}</h2>
            <div className="pillar-grid">
              {content.pillars.items.map((pillar, index) => (
                <article className="pillar" key={index} style={{ "--i": index } as CSSProperties}>
                  <Media image={pillar.image} shape={pillar.shape} sizes="(max-width: 760px) 45vw, 22vw" />
                  <h3 className="label">{pillar.title}</h3>
                  <p>{pillar.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="moments" aria-labelledby="moments-title">
          <div className="wrap moments-layout">
            <div className="moments-aside">
              <h2 id="moments-title">{content.moments.title}</h2>
              <p data-reveal>{content.moments.intro}</p>
              <Media className="moments-photo" image={content.moments.image} shape="arch" sizes="(max-width: 900px) 80vw, 26vw" />
            </div>

            <div className="moments-body">
              <ol className="moments-list">
                {content.moments.items.map((text, index) => (
                  <li className="moment-item" key={index}>
                    <span className="hairline" data-line aria-hidden="true" />
                    <div className="moment-row" data-reveal>
                      <span className="moment-num">0{index + 1}</span>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="moments-close" data-reveal>
                <p>{content.moments.closingText}</p>
                <Link className="text-link" href="/yhteydenotto">{content.navigation.contactLink}</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="minusta" aria-labelledby="about-title">
          <div className="wrap about-layout">
            <div className="about-panel">
              <h2 id="about-title">{content.about.title}</h2>
              {content.about.paragraphs.map((paragraph, index) => <p data-reveal key={index}>{paragraph}</p>)}
              <Link className="text-link" href="/minusta" data-reveal>{content.about.linkText}</Link>
            </div>
            <div className="about-portrait">
              <Media className="about-photo" image={content.about.portrait} shape="soft" sizes="(max-width: 900px) 75vw, 40vw" />
            </div>
          </div>
        </section>

        <section className="pricing" id="hinnasto" aria-labelledby="pricing-title">
          <div className="wrap">
            <div className="pricing-head">
              <h2 id="pricing-title">{content.services.title}</h2>
              <p data-reveal>{content.services.intro}</p>
            </div>

            <div className="package-grid">
              {content.services.packages.map((service, index) => (
                <article className={`package${service.featured ? " package-featured" : ""}`} key={index} data-card>
                  <span className="package-number">0{index + 1}</span>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.includes.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}
                  </ul>
                  <div className="package-price">
                    <span>{service.priceLabel}</span>
                    <strong>{service.price}</strong>
                  </div>
                  <Link className="package-link" href="/yhteydenotto">
                    {service.linkText}
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>

            <div className="focus" data-reveal>
              <span className="label">{content.services.focusLabel}</span>
              <p className="focus-line">{content.services.focusAreas.join(" · ")}</p>
            </div>
          </div>
        </section>

        <section className="story" aria-label={content.stories.sectionLabel}>
          <div className="wrap story-layout">
            <div className="story-quotes">
              {content.stories.quotes.map(({ quote, attribution }, index) => (
                <div className="story-quote" key={index}>
                  {index > 0 && <span className="hairline" data-line aria-hidden="true" />}
                  <blockquote className={index === 0 ? "story-primary" : "story-secondary"} data-reveal>
                    <p>“{quote}”</p>
                    <footer className="label">— {attribution}</footer>
                  </blockquote>
                </div>
              ))}
            </div>
            <div className="story-art">
              <Media className="story-main" image={content.stories.mainImage} shape="soft" sizes="(max-width: 760px) 70vw, 30vw" />
              <Media className="story-side" image={content.stories.smallImage} shape="circle" sizes="(max-width: 760px) 40vw, 16vw" />
            </div>
          </div>
        </section>

        <section className="faq" id="usein-kysyttya" aria-labelledby="faq-title">
          <div className="wrap faq-layout">
            <div className="faq-intro">
              <h2 id="faq-title">{content.faq.title}</h2>
              <p data-reveal>{content.faq.intro}</p>
            </div>
            <div className="faq-list">
              {content.faq.items.map(({ question, answer }, index) => (
                <details className="faq-item" key={index}>
                  <summary>
                    <span>{question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="yhteys" aria-labelledby="contact-title">
          <div className="wrap contact-layout">
            <div className="contact-intro">
              <h2 id="contact-title">{content.contact.title}</h2>
              <p data-reveal>{content.contact.intro}</p>
            </div>
            <ContactForm email={email} content={content.contact} />
          </div>
        </section>

        <section className="instagram" aria-labelledby="instagram-title">
          <div className="wrap">
            <div className="instagram-head">
              <h2 id="instagram-title">{content.instagram.title}</h2>
              <p>{content.instagram.note}</p>
            </div>
            <div className="instagram-grid">
              {content.instagram.images.map(({ image }, index) => (
                <div className="instagram-image" key={index}>
                  <Image src={imageUrl(image, 640, 640)} alt={image.alt} fill sizes="(max-width: 760px) 30vw, 19vw" />
                </div>
              ))}
            </div>
          </div>
        </section>
    </PageFrame>
  );
}
