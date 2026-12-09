import { defineDocuments } from "sanity/presentation";
import { homepageSectionNavigation, pageSingletonNavigation } from "./schema";

export const presentationResolve = {
  mainDocuments: defineDocuments([
    {
      route: "/",
      filter: '_type == "siteContent" && _id == "siteContent"',
    },
    ...homepageSectionNavigation.map(({ name }) => ({
      route: "/",
      filter: `_type == "${name}" && _id == "${name}"`,
    })),
    ...pageSingletonNavigation.map(({ name, route }) => ({
      route,
      filter: `_type == "${name}" && _id == "${name}"`,
    })),
  ]),
};
