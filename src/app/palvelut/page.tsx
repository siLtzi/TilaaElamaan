import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { cachedSanity } from "@/sanity/live";
import { HOME_PAGE_QUERY, SERVICES_PAGE_QUERY } from "@/sanity/queries";
import type { HomePageContent, ServicesPageContent } from "@/sanity/types";
import { PageFrame } from "../page-frame";
import { ServicesPageView } from "../content-page-views";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await cachedSanity({
    query: SERVICES_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });

  if (!data) throw new Error("Sanity document 'servicesPage' is missing.");
  const page = data as ServicesPageContent;
  return { title: page.seoTitle, description: page.seoDescription };
}

export default async function ServicesPage() {
  const preview = await draftMode();
  const perspective = preview.isEnabled ? "drafts" : "published";
  const [pageResponse, homeResponse] = await Promise.all([
    cachedSanity({ query: SERVICES_PAGE_QUERY, perspective, stega: preview.isEnabled }),
    cachedSanity({ query: HOME_PAGE_QUERY, perspective, stega: preview.isEnabled }),
  ]);

  if (!pageResponse.data) throw new Error("Sanity document 'servicesPage' is missing.");
  if (!homeResponse.data) throw new Error("Sanity homepage content is missing.");

  const page = pageResponse.data as ServicesPageContent;
  const home = homeResponse.data as HomePageContent;

  return (
    <PageFrame content={home} tagline={page.title} isDraft={preview.isEnabled}>
      <ServicesPageView page={page} navigation={home.navigation} />
    </PageFrame>
  );
}
