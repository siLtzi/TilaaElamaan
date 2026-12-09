import Link from "next/link";
import Image from "next/image";
import { stegaClean } from "@sanity/client/stega";
import type { HomePageContent } from "@/sanity/types";

export function SiteFooter({ content }: { content: HomePageContent }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-statement" data-reveal>{content.footer.statement}</p>
        <div className="footer-inner">
          <Link className="brand" href="/#alku" aria-label={`${content.navigation.brandName} – etusivu`}>
            <Image className="brand-logo" src={stegaClean(content.navigation.footerLogoUrl)} alt={content.navigation.brandName} width={1600} height={586} unoptimized />
          </Link>
          <nav className="footer-nav" aria-label={content.navigation.footerLabel}>
            <Link href="/#ajatus">{content.navigation.ideaLink}</Link>
            <Link href="/palvelut">{content.navigation.servicesLink}</Link>
            <Link href="/minusta">{content.navigation.aboutLink}</Link>
            <Link href="/asiakaspalautteet">{content.navigation.storiesLink}</Link>
            <Link href="/#usein-kysyttya">{content.navigation.faqLink}</Link>
            <Link href="/yhteydenotto">{content.navigation.contactLink}</Link>
          </nav>
          <Link className="text-link" href="/#alku">{content.footer.backToTop} <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  );
}
