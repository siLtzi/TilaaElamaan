import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { cachedSanity } from "@/sanity/live";
import { CONTACT_PAGE_QUERY, HOME_PAGE_QUERY } from "@/sanity/queries";
import type { ContactPageContent, HomePageContent } from "@/sanity/types";
import { PageFrame } from "../page-frame";
import { ContactPageView } from "../content-page-views";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await cachedSanity({
    query: CONTACT_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });

  if (!data) throw new Error("Sanity document 'contactPage' is missing.");
  const page = data as ContactPageContent;
  return { title: page.seoTitle, description: page.seoDescription };
}

export default async function ContactPage() {
  const preview = await draftMode();
  const perspective = preview.isEnabled ? "drafts" : "published";
  const [pageResponse, homeResponse] = await Promise.all([
    cachedSanity({ query: CONTACT_PAGE_QUERY, perspective, stega: preview.isEnabled }),
    cachedSanity({ query: HOME_PAGE_QUERY, perspective, stega: preview.isEnabled }),
  ]);

  if (!pageResponse.data) throw new Error("Sanity document 'contactPage' is missing.");
  if (!homeResponse.data) throw new Error("Sanity homepage content is missing.");

  const page = pageResponse.data as ContactPageContent;
  const home = homeResponse.data as HomePageContent;

  return (
    <PageFrame content={home} tagline={page.title} isDraft={preview.isEnabled}>
      <ContactPageView page={page} navigation={home.navigation} email={process.env.CONTACT_EMAIL?.trim()} />
    </PageFrame>
  );
}
