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

const sections = [
  { id: "homeSettings", type: "homeSettings", field: "settings" },
  { id: "homeNavigation", type: "homeNavigation", field: "navigation" },
  { id: "homeHero", type: "homeHero", field: "hero" },
  { id: "homeManifesto", type: "homeManifesto", field: "manifesto" },
  { id: "homePillars", type: "homePillars", field: "pillars" },
  { id: "homeMoments", type: "homeMoments", field: "moments" },
  { id: "homeAbout", type: "homeAbout", field: "about" },
  { id: "homeServices", type: "homeServices", field: "services" },
  { id: "homeStories", type: "homeStories", field: "stories" },
  { id: "homeFaq", type: "homeFaq", field: "faq" },
  { id: "homeContact", type: "homeContact", field: "contact" },
  { id: "homeInstagram", type: "homeInstagram", field: "instagram" },
  { id: "homeFooter", type: "homeFooter", field: "footer" },
];

const source = await client.fetch('*[_type == "siteContent" && _id == "siteContent"][0]');

if (!source) {
  throw new Error("The published homepage document 'siteContent' was not found; no content was migrated.");
}

for (const section of sections) {
  if (!source[section.field]) {
    throw new Error(`The homepage document is missing the '${section.field}' section; no further sections were migrated.`);
  }

  const document = {
    _id: section.id,
    _type: section.type,
    ...source[section.field],
  };
  const result = await client.createIfNotExists(document);
  console.log(`${result._rev ? "Ready" : "Skipped"}: ${section.field}`);
}

console.log("Homepage sections are ready in their separate Studio documents. The original document was left untouched.");
