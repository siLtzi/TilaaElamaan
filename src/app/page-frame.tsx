import { VisualEditing } from "next-sanity/visual-editing";
import type { ReactNode } from "react";
import { SanityLive } from "@/sanity/live";
import type { HomePageContent } from "@/sanity/types";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { SiteMotion } from "./site-motion";

export function PageFrame({ content, tagline, isDraft, intro, children }: {
  content: HomePageContent;
  tagline: string;
  isDraft: boolean;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {/* Next keeps the previous route mounted but hidden, so page scripts scope their DOM queries to this shell. */}
      <div className="page-shell" data-page-shell>
        {intro}
        <SiteMotion />
        <div className="scroll-progress" aria-hidden="true" />
        <a className="skip-link" href="#sisalto">{content.navigation.skipLink}</a>
        <SiteHeader content={content.navigation} tagline={tagline} />
        <main id="sisalto" tabIndex={-1}>{children}</main>
        <SiteFooter content={content} />
      </div>
      <SanityLive includeDrafts={isDraft} />
      {isDraft && <VisualEditing />}
    </>
  );
}
