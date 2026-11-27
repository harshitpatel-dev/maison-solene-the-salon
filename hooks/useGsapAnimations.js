"use client";

import { gsap, useGSAP, MEDIA } from "@/lib/gsap";

/**
 * Shared scroll animations for a section.
 *
 *   data-reveal-group  container that triggers its children
 *   data-reveal        staggered fade-up
 *   data-line          decorative line that draws horizontally
 *   data-parallax="8"  subtle vertical drift, in percent
 *   data-mask          frame that opens while its image settles
 *
 * `extra` adds section-specific motion. Nothing runs under reduced motion.
 */
export default function useGsapAnimations(scope, extra) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MEDIA, (context) => {
        const { motion, desktop } = context.conditions;
        if (!motion) return;

        const q = gsap.utils.selector(scope);

        q("[data-reveal-group]").forEach((group) => {
          // Opacity only (not visibility), so hidden links stay keyboard focusable.
          gsap.from(group.querySelectorAll("[data-reveal]"), {
            opacity: 0,
            y: 36,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.14,
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          });
        });

        q("[data-mask]").forEach((frame) => {
          const scrollTrigger = { trigger: frame, start: "top 82%", once: true };
          const timing = { duration: 1.7, ease: "power3.inOut", scrollTrigger };
          gsap.fromTo(
            frame,
            { clipPath: "inset(16% 14% 16% 14%)" },
            { ...timing, clipPath: "inset(0% 0% 0% 0%)", clearProps: "clipPath" },
          );
          gsap.from(frame.querySelectorAll("img"), {
            ...timing,
            scrollTrigger: { ...scrollTrigger },
            scale: 1.14,
            clearProps: "transform",
          });
        });

        q("[data-line]").forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 88%", once: true },
          });
        });

        if (desktop) {
          q("[data-parallax]").forEach((el) => {
            const amount = Number(el.dataset.parallax) || 6;
            gsap.fromTo(
              el,
              { yPercent: -amount },
              {
                yPercent: amount,
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        }

        return extra?.({ q, desktop });
      });
    },
    { scope },
  );
}
