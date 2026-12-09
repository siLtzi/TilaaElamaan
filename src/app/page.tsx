import { draftMode } from "next/headers";
import { cachedSanity } from "@/sanity/live";
import { HOME_PAGE_QUERY } from "@/sanity/queries";
import type { HomePageContent } from "@/sanity/types";
import { HomePage } from "./home-page";

export const instant = false;

export default async function Page() {
  const preview = await draftMode();
  const { data } = await cachedSanity({
    query: HOME_PAGE_QUERY,
    perspective: preview.isEnabled ? "drafts" : "published",
    stega: preview.isEnabled,
  });

  if (!data) {
    throw new Error("Sanity document 'siteContent' is missing. Run the initial content import.");
  }

  return (
    <HomePage
      content={data as HomePageContent}
      email={process.env.CONTACT_EMAIL?.trim()}
      isDraft={preview.isEnabled}
    />
  );
}
