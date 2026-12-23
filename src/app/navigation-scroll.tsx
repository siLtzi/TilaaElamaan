"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

export function NavigationScroll() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const historyPath = useRef<string | null>(null);

  useLayoutEffect(() => {
    const onPopState = () => {
      historyPath.current = window.location.pathname === previousPath.current
        ? null
        : window.location.pathname;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useLayoutEffect(() => {
    if (pathname === previousPath.current) return;

    const isHistoryNavigation = historyPath.current === pathname;
    historyPath.current = null;
    previousPath.current = pathname;

    if (!isHistoryNavigation && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname]);

  return null;
}
