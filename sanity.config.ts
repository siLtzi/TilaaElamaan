"use client";

import { defineConfig, defineSingleton } from "sanity";
import { presentationTool } from "sanity/presentation";
import { structureTool } from "sanity/structure";
import { presentationResolve } from "./src/sanity/presentation";
import { homepageSectionNavigation, pageSingletonNavigation, schemaTypes } from "./src/sanity/schema";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
// The Studio is embedded in the site, so by default the preview is the site the Studio is opened from.
const previewUrl = process.env.NEXT_PUBLIC_SANITY_PREVIEW_URL
  || (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");

if (!projectId || !dataset) {
  throw new Error("Add the Sanity project ID and dataset to your environment variables.");
}

export default defineConfig({
  name: "default",
  title: "Tilaa elämään",
  projectId,
  dataset,
  basePath: "/studio",
  document: {
    singletons: [...homepageSectionNavigation, ...pageSingletonNavigation].map(({ name, title }) =>
      defineSingleton({ documentId: name, schemaType: name, title }),
    ),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Sivuston sisältö")
          .items([
            S.listItem()
              .id("homePage")
              .title("Etusivu")
              .child(
                S.list()
                  .id("homePageSections")
                  .title("Etusivu")
                  .items(
                    homepageSectionNavigation.map(({ name, title }) =>
                      S.listItem()
                        .id(name)
                        .title(title)
                        .child(S.document().singleton(name)),
                    ),
                  ),
              ),
            ...pageSingletonNavigation.map(({ name, title }) =>
              S.listItem().id(name).title(title).child(S.document().singleton(name)),
            ),
            S.listItem()
              .id("future-portfolio")
              .title("Portfolio")
              .child(
                S.list()
                  .id("future-portfolio-sections")
                  .title("Portfolio – lisätään myöhemmin")
                  .items([]),
              ),
          ]),
    }),
    presentationTool({
      previewUrl: {
        initial: previewUrl,
        previewMode: {
          enable: "/api/draft-mode/enable",
          disable: "/api/draft-mode/disable",
        },
      },
      resolve: presentationResolve,
    }),
  ],
  schema: { types: schemaTypes },
});
