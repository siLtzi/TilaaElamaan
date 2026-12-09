"use client";

import Image from "next/image";
import Link from "next/link";
import { stegaClean } from "@sanity/client/stega";
import { usePathname } from "next/navigation";
import type { HomePageContent } from "@/sanity/types";
import { type CSSProperties, useEffect, useRef, useState } from "react";

type NavigationContent = HomePageContent["navigation"];

export function SiteHeader({ content, tagline }: { content: NavigationContent; tagline: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const links = [
    { href: "/palvelut", label: content.servicesLink, className: "nav-prices" },
    { href: "/minusta", label: content.aboutLink },
    { href: "/asiakaspalautteet", label: content.storiesLink },
  ];

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      // Hide while reading downwards, reveal as soon as the visitor scrolls back up.
      if (Math.abs(y - lastY) > 4) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const shell = menuRef.current?.closest("[data-page-shell]");
    const page = [shell?.querySelector("main"), shell?.querySelector(".site-footer")];
    document.documentElement.classList.toggle("menu-open", open);
    page.forEach((element) => element?.toggleAttribute("inert", open));
    if (!open) return;

    menuRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const desktop = window.matchMedia("(min-width: 901px)");
    const onDesktop = () => desktop.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      document.documentElement.classList.remove("menu-open");
      page.forEach((element) => element?.removeAttribute("inert"));
    };
  }, [open]);

  return (
    <header
      className="site-header"
      id="alku"
      data-scrolled={scrolled || undefined}
      data-hidden={(hidden && !open) || undefined}
      data-open={open || undefined}
    >
      <div className="wrap header-inner">
        <Link className="brand" href="/#alku" aria-label={`${content.brandName} – etusivu`} onClick={() => setOpen(false)}>
          <Image className="brand-logo" src={stegaClean(content.headerLogoUrl)} alt={content.brandName} width={1217} height={269} preload unoptimized />
        </Link>

        <nav className="desktop-nav" aria-label={content.headerLabel}>
          {links.map(({ href, label, className }) => (
            <Link className={className} href={href} key={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
          <Link className="nav-contact" href="/yhteydenotto" aria-current={pathname === "/yhteydenotto" ? "page" : undefined}>
            <span>{content.contactLink}</span>
            <span className="nav-contact-arrow" aria-hidden="true">→</span>
          </Link>
        </nav>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? content.menuCloseLabel : content.menuOpenLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" ref={menuRef} data-lenis-prevent inert={!open}>
        <nav className="wrap mobile-menu-inner" aria-label={content.mobileMenuLabel}>
          <ul>
            {[...links, { href: "/yhteydenotto", label: content.contactLink }].map(({ href, label }, index) => (
              <li key={href} style={{ "--i": index } as CSSProperties}>
                <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setOpen(false)}>
                  <span>{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mobile-menu-tagline">{tagline}</p>
        </nav>
      </div>
    </header>
  );
}
