import type { Metadata } from "next";
import { DM_Sans, Jost } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { HOME_PAGE_QUERY } from "@/sanity/queries";
import { cachedSanity } from "@/sanity/live";
import type { HomePageContent } from "@/sanity/types";
import { NavigationScroll } from "./navigation-scroll";
import "lenis/dist/lenis.css";
import "./globals.css";

// Hide intro elements before first paint so the load reveal never flashes; falls back to visible content if JS stalls.
const motionBootstrap = `if(matchMedia("(prefers-reduced-motion: no-preference)").matches){var d=document.documentElement;d.classList.add("motion","intro");setTimeout(function(){if(!window.__motionReady)d.classList.remove("motion","intro")},3500)}`;

const display = Jost({
  weight: ["200", "400", "500"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = DM_Sans({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await cachedSanity({
    query: HOME_PAGE_QUERY,
    perspective: "published",
    stega: false,
  });

  if (!data) {
    throw new Error("Sanity document 'siteContent' is missing. Run the initial content import.");
  }

  const content = data as HomePageContent;

  return {
    title: content.settings.seoTitle,
    description: content.settings.seoDescription,
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fi" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>
        <Suspense fallback={null}><NavigationScroll /></Suspense>
        {children}
        <Script id="motion-bootstrap" strategy="beforeInteractive">{motionBootstrap}</Script>
      </body>
    </html>
  );
}
