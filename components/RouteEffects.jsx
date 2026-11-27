"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Keeps scrolling and ScrollTrigger correct across route changes.
 * Must render before the page content: its layout effect then runs before the new
 * page creates its triggers, so they measure from the right scroll position.
 */
export default function RouteEffects() {
  const pathname = usePathname();
  const lenis = useSmoothScroll();
  const previous = useRef(pathname);
  const traversing = useRef(false); // back / forward: leave scroll restoration alone
  const handled = useRef(null);

  useEffect(() => {
    const onPop = () => {
      if (window.location.pathname !== previous.current) traversing.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!traversing.current) {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true, force: true });
    }
  }, [pathname, lenis]);

  useEffect(() => {
    if (!lenis || handled.current === pathname) return;
    const frame = requestAnimationFrame(() => {
      handled.current = pathname;
      lenis.resize();
      ScrollTrigger.refresh();
      const { hash } = window.location;
      if (hash && !traversing.current && document.getElementById(hash.slice(1))) {
        lenis.scrollTo(hash, { immediate: true, force: true });
      }
      traversing.current = false;
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, lenis]);

  return null;
}
