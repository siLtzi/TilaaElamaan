"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { useEffect, useRef } from "react";

const EASE = "expo.out";
const MOTION = "(prefers-reduced-motion: no-preference)";

export function SiteMotion() {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const scope = markerRef.current?.closest<HTMLElement>("[data-page-shell]");
    if (!scope) return;

    gsap.registerPlugin(ScrollTrigger, SplitText);
    // Mobile address-bar show/hide changes the viewport height; recalculating every trigger then causes visible jumps.
    ScrollTrigger.config({ ignoreMobileResize: true });
    const root = document.documentElement;
    const one = <T extends HTMLElement = HTMLElement>(selector: string) => scope.querySelector<T>(selector);
    const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector, scope);
    const media = gsap.matchMedia(scope);

    media.add("(prefers-reduced-motion: reduce)", () => {
      root.classList.remove("motion", "intro");
    });

    // Keep everything strictly vertical — no scroll hijacking or magnetic button jumping.
    media.add(MOTION, () => {
      const touch = window.matchMedia("(pointer: coarse)").matches;
      // Native touch scrolling runs off the main thread, so scroll-linked values are smoothed briefly instead of jittering.
      const scrub = touch ? 0.4 : true;
      const lenis = new Lenis({
        lerp: 0.1,
        anchors: { offset: -16 },
        prevent: () => root.classList.contains("menu-open"),
      });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Quiet scroll-progress hairline at the top edge of the viewport.
      gsap.to(all(".scroll-progress"), {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub },
      });

      // The logo curtain precedes the hero on the first page load only.
      const homeHero = one(".hero");
      const subpageHero = one(".subpage-hero");
      const loader = one(".loader");
      const curtain = root.classList.contains("intro") && loader !== null;
      if (!curtain) root.classList.remove("intro");
      const intro = gsap.timeline({ defaults: { ease: EASE } });
      if (curtain && loader) {
        lenis.stop();
        intro
          .fromTo(loader.querySelectorAll(".logo-name"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.1)
          .fromTo(loader.querySelectorAll(".logo-rule"), { width: 0 }, { width: 1600, duration: 0.8, ease: "power2.inOut" }, 0.55)
          .fromTo(loader.querySelectorAll(".logo-subtitle"), { width: 0 }, { width: 1600, duration: 0.9, ease: "power2.inOut" }, 0.8)
          .to(loader.querySelectorAll(".loader-logo"), { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: "power3.in" }, 1.75)
          .to(loader, { yPercent: -100, duration: 1.2, ease: "power4.inOut" }, 1.95)
          .fromTo(loader, { "--curve": 0 }, { "--curve": 1, duration: 0.6, ease: "power2.in" }, 1.95)
          .to(loader, { "--curve": 0, duration: 0.6, ease: "power2.out" }, 2.55)
          .add(() => {
            root.classList.remove("intro");
            lenis.start();
            const hash = window.location.hash.slice(1);
            const anchor = hash ? [...scope.querySelectorAll<HTMLElement>("[id]")].find((element) => element.id === hash) : undefined;
            if (anchor && window.scrollY < 2) lenis.scrollTo(anchor, { offset: -16, immediate: true });
            ScrollTrigger.refresh();
          });
      }

      const heroAt = curtain ? 2.3 : 0.1;
      if (homeHero) {
        intro
          .fromTo(all(".hero-piece-arch .media"),
            { clipPath: "polygon(0% 100%, 100% 75%, 100% 100%, 0% 100%)" },
            { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 1.8, ease: "power3.inOut" }, heroAt - 0.1)
          .fromTo(all(".hero-piece-arch img"), { scale: 1.16 }, { scale: 1, duration: 2.1, ease: "power3.out" }, heroAt)
          .fromTo(all(".hero-piece-circle .media"),
            { clipPath: "circle(0% at 50% 50%)" },
            { clipPath: "circle(72% at 50% 50%)", duration: 1.45, ease: "power3.inOut" }, heroAt + 0.45)
          .fromTo(all(".hero-piece-circle img"), { scale: 1.18 }, { scale: 1, duration: 1.8 }, heroAt + 0.45)
          .fromTo(all(".hero-ring"), { autoAlpha: 0, scale: 0.94 }, { autoAlpha: 1, scale: 1, duration: 1.6 }, heroAt + 0.3)
          .fromTo(all(".hero-title .line > span"),
            { autoAlpha: 0, y: 20, xPercent: (index: number) => index === 1 ? 5 : -5 },
            { autoAlpha: 1, y: 0, xPercent: 0, duration: 1.35, stagger: 0.14, ease: "power4.out" }, heroAt + 0.15)
          .fromTo(all(".hero-foot > *"), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.12 }, heroAt + 0.7);
      } else if (subpageHero) {
        intro
          .fromTo(all(".subpage-hero-image"),
            { clipPath: "inset(100% 0% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power3.inOut" }, 0.1)
          .fromTo(all(".subpage-hero-image:not(.media-contain) img"), { scale: 1.15 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0.1)
          .fromTo(all(".subpage-title .line > span"),
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.12, ease: "power4.out" }, 0.25)
          .fromTo(all(".subpage-hero-copy > .label, .subpage-lead, .subpage-hero-copy .button"),
            { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 0.55);
      }

      const splits = all("#sisalto h2").map((heading) =>
        SplitText.create(heading, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit(self) {
            self.masks.forEach((mask) => mask.classList.add("split-mask"));
            gsap.set(heading, { visibility: "visible" });
            const sideways = heading.closest(".about, .faq, .instagram") !== null;
            return gsap.fromTo(self.lines, {
              xPercent: sideways ? -8 : 0,
              yPercent: sideways ? 0 : 105,
              opacity: sideways ? 0 : 1,
            }, {
              xPercent: 0, yPercent: 0, opacity: 1,
              duration: sideways ? 1.1 : 1.35, stagger: 0.12, ease: EASE,
              scrollTrigger: { trigger: heading, start: "top 88%", toggleActions: "play none none none" },
            });
          },
        }),
      );

      // Each word of the manifesto lights up as it is read.
      const manifesto = one("[data-words]");
      const words = manifesto && SplitText.create(manifesto, {
        type: "words",
        autoSplit: true,
        onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.55 }, {
          opacity: 1, ease: "none", stagger: 0.1,
          scrollTrigger: { trigger: manifesto, start: "top 78%", end: "bottom 48%", scrub },
        }),
      });

      all("[data-line]").forEach((line) => {
        gsap.fromTo(line, { scaleX: 0 }, {
          scaleX: 1, duration: 1.4, ease: "power3.inOut",
          scrollTrigger: { trigger: line, start: "top 92%", toggleActions: "play none none none" },
        });
      });

      all("[data-reveal]").forEach((element) => {
        const sideways = element.classList.contains("moment-row");
        gsap.fromTo(element, { autoAlpha: 0, y: sideways ? 0 : 18, x: sideways ? -16 : 0 }, {
          autoAlpha: 1, y: 0, x: 0,
          duration: 1.1, ease: EASE,
          scrollTrigger: { trigger: element, start: "top 92%", toggleActions: "play none none none" },
        });
      });

      all(".pillar .media").forEach((image, index) => {
        gsap.timeline({
          scrollTrigger: { trigger: image, start: "top 88%", toggleActions: "play none none none" },
        })
          .fromTo(image,
            { autoAlpha: 0, y: 54, rotationX: 16, rotationY: index % 2 ? -12 : 12, scale: 0.94, transformPerspective: 1000, transformOrigin: "50% 100%" },
            { autoAlpha: 1, y: 0, rotationX: 0, rotationY: 0, scale: 1, duration: 1.55, ease: "power3.out" })
          .fromTo(image.querySelectorAll("img"),
            { scale: 1.14 },
            { scale: 1, duration: 1.9, ease: "power3.out" }, 0);
      });

      const momentsPhoto = one(".moments-photo");
      if (momentsPhoto) {
        gsap.timeline({
          scrollTrigger: { trigger: momentsPhoto, start: "top 86%", toggleActions: "play none none none" },
        })
          .fromTo(momentsPhoto,
            { "--reveal-cover": 1 },
            { "--reveal-cover": 0, duration: 1.65, ease: "power3.inOut" })
          .fromTo(momentsPhoto.querySelectorAll("img"),
            { yPercent: 10, scale: 1.16 },
            { yPercent: 0, scale: 1, duration: 1.9, ease: "power3.out" }, 0.1);
      }

      const portrait = one(".about-portrait");
      if (portrait) {
        gsap.timeline({
          scrollTrigger: { trigger: portrait, start: "top 85%", toggleActions: "play none none none" },
        })
          .fromTo(portrait,
            { autoAlpha: 0, y: 36, rotation: -4, scale: 0.98 },
            { autoAlpha: 1, y: 0, rotation: -1.5, scale: 1, duration: 1.8, ease: "power3.out" })
          .fromTo(portrait.querySelectorAll("img"),
            { xPercent: -6, scale: 1.16 },
            { xPercent: 0, scale: 1, duration: 2.1, ease: "power3.out" }, 0);
      }

      const storyArt = one(".story-art");
      if (storyArt) {
        gsap.timeline({
          scrollTrigger: { trigger: storyArt, start: "top 84%", toggleActions: "play none none none" },
        })
          .fromTo(storyArt.querySelectorAll(".story-main"),
            { "--reveal-shutters": 0 },
            { "--reveal-shutters": 101, duration: 1.6, ease: "power3.inOut" })
          .fromTo(storyArt.querySelectorAll(".story-main img"),
            { scale: 1.18 },
            { scale: 1, duration: 2, ease: "power3.out" }, 0)
          .fromTo(storyArt.querySelectorAll(".story-side"),
            { autoAlpha: 0, x: -24, y: 48, rotation: -14, scale: 0.82, transformOrigin: "50% 100%" },
            { autoAlpha: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 1.4, ease: "power3.out" }, 0.6);
      }

      all(".pillar > :not(.media), [data-card]").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: element.hasAttribute("data-card") ? 30 : 14 }, {
          autoAlpha: 1, y: 0,
          duration: 1.1, ease: EASE,
          scrollTrigger: { trigger: element, start: "top 95%", toggleActions: "play none none none" },
        });
      });

      const instagramGrid = one(".instagram-grid");
      const instagramAnimations: gsap.core.Timeline[] = [];
      let instagramObserver: MutationObserver | undefined;
      if (instagramGrid) {
        const initialized = new WeakSet<HTMLElement>();
        const animateInstagram = () => {
          const images = gsap.utils.toArray<HTMLElement>(".instagram-image", instagramGrid).filter((image) =>
            !initialized.has(image) && image.querySelector("[data-instagram-ready]"),
          );
          if (!images.length) return;
          const instagram = gsap.timeline({
            scrollTrigger: { trigger: instagramGrid, start: "top 88%", toggleActions: "play none none none" },
          });
          instagramAnimations.push(instagram);
          const center = (images.length - 1) / 2;
          images.forEach((image, index) => {
            initialized.add(image);
            const delay = Math.abs(index - center) * 0.14;
            instagram
              .fromTo(image,
                { clipPath: "inset(49% 0% 49% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power3.inOut" }, delay)
              .fromTo(image.querySelectorAll("img"),
                { scale: 1.16, yPercent: index % 2 ? -8 : 8 },
                { scale: 1, yPercent: 0, duration: 1.65, ease: "power3.out" }, delay);
          });
          ScrollTrigger.refresh();
        };
        animateInstagram();
        instagramObserver = new MutationObserver(animateInstagram);
        instagramObserver.observe(instagramGrid, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-instagram-ready"] });
      }

      const faq = one(".faq-list");
      const refresh = () => ScrollTrigger.refresh();
      faq?.addEventListener("toggle", refresh, true);
      // Late font swaps shift layout; re-measure trigger positions once the final fonts are in.
      let active = true;
      document.fonts?.ready.then(() => active && ScrollTrigger.refresh());

      (window as Window & { __motionReady?: boolean }).__motionReady = true;

      return () => {
        active = false;
        instagramObserver?.disconnect();
        instagramAnimations.forEach((animation) => {
          animation.scrollTrigger?.kill();
          animation.revert();
        });
        faq?.removeEventListener("toggle", refresh, true);
        splits.forEach((split) => split.revert());
        words?.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    media.add(`${MOTION} and (pointer: fine)`, () => {
      // Scroll-scrubbed image drift runs only with a mouse or trackpad; on touch screens it cannot stay in sync with native scrolling.
      const hero = one(".hero");
      const heroPieces = all(".hero-piece");
      heroPieces.forEach((piece) => {
        gsap.to(piece, {
          yPercent: -14 * Number(piece.dataset.depth ?? 1), ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      });

      all("[data-parallax]")
        .filter((element) => !element.closest(".hero"))
        .forEach((element) => {
          gsap.fromTo(element, { yPercent: -6 }, {
            yPercent: 6, ease: "none",
            scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });

      const follow = { duration: 1.1, ease: "power3" };
      const pieces = heroPieces.map((piece) => {
        const target = piece.querySelector<HTMLElement>(".media") ?? piece;
        return { x: gsap.quickTo(target, "x", follow), y: gsap.quickTo(target, "y", follow), depth: Number(piece.dataset.depth ?? 1) };
      });
      const onHeroMove = (event: PointerEvent) => {
        const nx = event.clientX / window.innerWidth - 0.5;
        const ny = event.clientY / window.innerHeight - 0.5;
        pieces.forEach(({ x, y, depth }) => { x(nx * 18 * depth); y(ny * 14 * depth); });
      };
      const onHeroLeave = () => pieces.forEach(({ x, y }) => { x(0); y(0); });
      hero?.addEventListener("pointermove", onHeroMove);
      hero?.addEventListener("pointerleave", onHeroLeave);

      return () => {
        hero?.removeEventListener("pointermove", onHeroMove);
        hero?.removeEventListener("pointerleave", onHeroLeave);
      };
    });

    return () => media.revert();
  }, []);

  return <span ref={markerRef} hidden />;
}
