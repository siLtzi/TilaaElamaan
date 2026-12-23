import Link from "next/link";
import { ContactForm } from "./contact-form";
import { BeforeAfterComparison } from "./before-after-comparison";
import { HeadingLines, Media } from "./media";
import type {
  AboutPageContent,
  ContactPageContent,
  HomePageContent,
  ServicesPageContent,
  TestimonialsPageContent,
} from "@/sanity/types";

function PageHero({ eyebrow, title, intro, image, actionLabel, containImage = false }: {
  eyebrow: string;
  title: string;
  intro: string;
  image: ServicesPageContent["heroImage"] | TestimonialsPageContent["mainImage"];
  actionLabel?: string;
  containImage?: boolean;
}) {
  return (
    <section className="subpage-hero">
      <div className="wrap subpage-hero-layout">
        <div className="subpage-hero-copy">
          <p className="label">{eyebrow}</p>
          <h1 className="subpage-title"><HeadingLines text={title} /></h1>
          <p className="subpage-lead">{intro}</p>
          {actionLabel && (
            <Link className="button" href="/yhteydenotto">
              <span>{actionLabel}</span>
              <span className="button-icon" aria-hidden="true">→</span>
            </Link>
          )}
        </div>
        <div className="subpage-hero-art">
          <div className="subpage-hero-orbit" aria-hidden="true" />
          <Media className="subpage-hero-image" image={image} shape={containImage ? "soft" : "arch"} contain={containImage} sizes="(max-width: 900px) 78vw, 40vw" />
        </div>
      </div>
    </section>
  );
}

export function ServicesPageView({ page, navigation }: {
  page: ServicesPageContent;
  navigation: HomePageContent["navigation"];
}) {
  return (
    <>
      <PageHero
        eyebrow={navigation.servicesLink}
        title={page.title}
        intro={page.intro}
        image={page.heroImage}
        actionLabel={navigation.contactLink}
      />
      <section className="pricing services-page-packages" aria-labelledby="packages-title">
        <div className="wrap">
          <div className="pricing-head">
            <h2 id="packages-title">{page.packagesTitle || "Palvelupaketit"}</h2>
            {page.packagesIntro && <p className="multiline-text" data-reveal>{page.packagesIntro}</p>}
          </div>
          <div className="package-grid">
            {page.packages.map((service, index) => (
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
          {page.businessServices?.enabled && page.businessServices.description?.trim() && (
            <article className="business-services" data-card>
              <div>
                <h2>{page.businessServices.title || "Palvelut yrityksille"}</h2>
                <p className="multiline-text">{page.businessServices.description}</p>
                {page.businessServices.price && <p className="business-price">{page.businessServices.price}</p>}
              </div>
              <Link className="button" href="/yhteydenotto">
                <span>{page.businessServices.linkText || "Pyydä tarjous"}</span>
                <span className="button-icon" aria-hidden="true">→</span>
              </Link>
            </article>
          )}
          <div className="focus" data-reveal>
            <span className="label">{page.focusLabel}</span>
            <p className="focus-line">{page.focusAreas.join(" · ")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPageView({ page, navigation }: {
  page: AboutPageContent;
  navigation: HomePageContent["navigation"];
}) {
  return (
    <section className="about about-page" aria-labelledby="about-page-title">
      <div className="wrap about-layout">
        <div className="about-panel">
          <p className="label">{navigation.aboutLink}</p>
          <h1 className="about-page-title" id="about-page-title"><HeadingLines text={page.title} /></h1>
          <p className="about-page-intro" data-reveal>{page.intro}</p>
          {page.paragraphs.map((paragraph, index) => <p data-reveal key={index}>{paragraph}</p>)}
          <Link className="text-link" href="/yhteydenotto" data-reveal>{page.linkText}</Link>
        </div>
        <div className="about-portrait">
          <Media className="about-photo" image={page.portrait} shape="soft" sizes="(max-width: 900px) 75vw, 40vw" />
        </div>
      </div>
    </section>
  );
}

export function ContactPageView({ page, navigation, email }: {
  page: ContactPageContent;
  navigation: HomePageContent["navigation"];
  email?: string;
}) {
  return (
    <section className="contact contact-page" aria-labelledby="contact-page-title">
      <div className="wrap">
        <div className="contact-page-heading">
          <p className="label">{navigation.contactLink}</p>
          <h1 id="contact-page-title"><HeadingLines text={page.title} /></h1>
        </div>
        <div className="contact-page-layout">
          <div className="contact-page-copy">
            <p data-reveal>{page.intro}</p>
            <Media className="contact-page-image" image={page.image} shape="arch" sizes="(max-width: 900px) 78vw, 34vw" />
          </div>
          <ContactForm email={email} content={page} />
        </div>
      </div>
    </section>
  );
}

export function TestimonialsPageView({ page, navigation }: {
  page: TestimonialsPageContent;
  navigation: HomePageContent["navigation"];
}) {
  return (
    <>
      <PageHero
        eyebrow={navigation.storiesLink}
        title={page.title}
        intro={page.intro}
        image={page.mainImage}
        containImage
      />
      {page.comparisons && page.comparisons.length > 0 && (
        <section className="comparisons-section" aria-labelledby="comparisons-title">
          <div className="wrap">
            <h2 id="comparisons-title">{page.comparisonsTitle || "Ennen ja jälkeen"}</h2>
            <div className="comparisons-list">
              {page.comparisons.map((item) => <BeforeAfterComparison item={item} key={item._key} />)}
            </div>
          </div>
        </section>
      )}
      <section className="testimonials-page" aria-label={page.sectionLabel}>
        <div className="wrap">
          <div className="testimonials-page-heading">
            <p className="label">{page.sectionLabel}</p>
            <Media className="testimonials-page-image" image={page.smallImage} shape="circle" sizes="(max-width: 760px) 34vw, 14vw" />
          </div>
          <div className="testimonials-grid">
            {page.quotes.map(({ quote, attribution }, index) => (
              <article className="testimonial-card" key={index}>
                <span className="testimonial-index" aria-hidden="true">0{index + 1}</span>
                <blockquote>
                  <p>“{quote}”</p>
                  <footer className="label">— {attribution}</footer>
                </blockquote>
              </article>
            ))}
          </div>
          <Link className="text-link testimonials-contact-link" href="/yhteydenotto">{navigation.contactLink}</Link>
        </div>
      </section>
    </>
  );
}
