"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export default function useLenis() {
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    // Lenis honours prefers-reduced-motion itself (anchor jumps become instant).
    const instance = new Lenis({ anchors: true, lerp: 0.1 });
    const tick = (time) => instance.raf(time * 1000);

    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);

    // Web fonts change text height, which moves trigger positions.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return lenis;
}
