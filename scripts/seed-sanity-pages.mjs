import { createClient } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !dataset || !token) {
  throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, and SANITY_API_WRITE_TOKEN in .env.local.");
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2026-12-09",
  useCdn: false,
  token,
});

const [navigation, hero, about, services, contact, stories] = await Promise.all([
  client.fetch('*[_id == "homeNavigation"][0]'),
  client.fetch('*[_id == "homeHero"][0]{mainImage}'),
  client.fetch('*[_id == "homeAbout"][0]{title, paragraphs, linkText, portrait}'),
  client.fetch('*[_id == "homeServices"][0]{title, intro, packages, focusAreas, focusLabel}'),
  client.fetch('*[_id == "homeContact"][0]{title, intro, nameLabel, emailLabel, challengeLabel, challengePlaceholder, challenges, messageLabel, emailButton, copyButton, draftFieldLabel, emailSubject, copiedMessage, copyFallbackMessage, noEmailNote}'),
  client.fetch('*[_id == "homeStories"][0]{sectionLabel, quotes, mainImage, smallImage}'),
]);

if (!navigation || !hero?.mainImage || !about?.portrait || !services?.packages || !contact?.challenges || !stories?.quotes) {
  throw new Error("Homepage section documents are incomplete. Import the homepage sections before running this command.");
}

await client.patch("homeNavigation").setIfMissing({ storiesLink: "Asiakaspalautteet" }).commit();

const pages = [
  {
    _id: "servicesPage",
    _type: "servicesPage",
    seoTitle: "Palvelut ja hinnasto | Tilaa elämään",
    seoDescription: "Tutustu ammattijärjestäjän palveluihin ja löydä omaan arkeesi sopiva tapa aloittaa kodin järjestäminen.",
    title: services.title,
    intro: services.intro,
    heroImage: hero.mainImage,
    packages: services.packages,
    focusAreas: services.focusAreas,
    focusLabel: services.focusLabel,
  },
  {
    _id: "aboutPage",
    _type: "aboutPage",
    seoTitle: "Minusta | Tilaa elämään",
    seoDescription: "Tutustu Ellaan, koulutettuun ammattijärjestäjään, ja hänen lempeään tapaansa auttaa kodin järjestämisessä.",
    title: about.title,
    intro: "Järjestämisen ei tarvitse tarkoittaa täydellistä kotia. Se voi tehdä arjesta kevyemmän ja kodista paremmin omasi näköisen.",
    paragraphs: about.paragraphs,
    linkText: about.linkText,
    portrait: about.portrait,
  },
  {
    _id: "contactPage",
    _type: "contactPage",
    seoTitle: "Ota yhteyttä | Tilaa elämään",
    seoDescription: "Kerro, mikä kotona kaipaisi apua. Mietitään yhdessä sopiva tapa aloittaa, ilman sitoutumista.",
    ...contact,
    image: hero.mainImage,
  },
  {
    _id: "testimonialsPage",
    _type: "testimonialsPage",
    seoTitle: "Asiakaspalautteet | Tilaa elämään",
    seoDescription: "Lue asiakkaiden kokemuksia ammattijärjestäjän kanssa työskentelystä ja kodin järjestämisestä.",
    title: "Asiakaskokemuksia",
    intro: "Järjestämisen aloittaminen voi tuntua isolta askeleelta. Tässä muutama kokemus siitä, millaista yhdessä tekeminen on.",
    sectionLabel: stories.sectionLabel,
    quotes: stories.quotes,
    mainImage: stories.mainImage,
    smallImage: stories.smallImage,
  },
];

for (const page of pages) {
  await client.createIfNotExists(page);
  console.log(`Ready: ${page._id}`);
}

console.log("Standalone page documents are ready. Existing page content was not overwritten.");
