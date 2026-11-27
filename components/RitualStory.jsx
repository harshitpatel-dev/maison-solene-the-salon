"use client";

import { useRef } from "react";
import Image from "next/image";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { RITUAL_MOMENTS } from "@/lib/content";

export default function RitualStory() {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q, desktop }) => {
    const panels = q(".ritual-panel");

    // Mobile and tablet: a natural vertical sequence.
    if (!desktop) {
      panels.forEach((panel) => {
        gsap.from(panel.querySelectorAll(".ritual-media, .ritual-line"), {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: panel, start: "top 82%", once: true },
        });
      });
      return;
    }

    const section = ref.current;
    const track = q(".ritual-track")[0];
    section.dataset.horizontal = "";
    const distance = () => track.scrollWidth - window.innerWidth;

    const slide = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        refreshPriority: 1,
      },
    });

    panels.forEach((panel) => {
      const inView = { trigger: panel, containerAnimation: slide, scrub: true };

      gsap.fromTo(
        panel.querySelector(".ritual-media"),
        { clipPath: "inset(14% 0% 14% 28%)", opacity: 0.35 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          opacity: 1,
          ease: "none",
          scrollTrigger: { ...inView, start: "left 95%", end: "left 45%" },
        },
      );

      gsap.fromTo(
        panel.querySelectorAll(".ritual-line"),
        { opacity: 0, x: 60 },
        {
          opacity: 1,
          x: 0,
          ease: "none",
          stagger: 0.15,
          scrollTrigger: { ...inView, start: "left 80%", end: "left 30%" },
        },
      );
    });

    gsap.fromTo(
      q(".ritual-progress"),
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );

    ScrollTrigger.refresh();

    return () => {
      delete section.dataset.horizontal;
      // Reverting doesn't reliably clear these offsets, which would widen narrow layouts.
      gsap.set([track, ...q(".ritual-media, .ritual-line")], { clearProps: "all" });
    };
  });

  return (
    <section ref={ref} id="ritual" className="ritual on-rose relative overflow-x-clip bg-rose">
      <div className="ritual-track">
        <header data-reveal-group className="ritual-intro gutter pt-24 pb-16 lg:pt-36">
          <p data-reveal className="eyebrow">
            A ritual, not just a treatment
          </p>
          <h2 data-reveal className="display mt-6 max-w-[11ch]">
            Every moment of care tells a different story.
          </h2>
        </header>

        {RITUAL_MOMENTS.map((moment) => (
          <article key={moment.number} className="ritual-panel gutter pb-20 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-x-16 lg:pb-32">
            <div className="ritual-media relative aspect-[4/5] overflow-hidden sm:aspect-[4/3]">
              <Image
                src={moment.image}
                alt={moment.alt}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="pt-8 lg:pt-0">
              <span className="ritual-line block font-serif text-[clamp(4.5rem,9vw,9rem)] leading-none font-light text-brandy italic">
                {moment.number}
              </span>
              <h3 className="ritual-line mt-4 text-[clamp(2.25rem,3.6vw,3.75rem)] leading-none uppercase">
                {moment.title}
              </h3>
              <p className="ritual-line mt-5 max-w-sm">{moment.text}</p>
            </div>
          </article>
        ))}
      </div>

      <span
        className="ritual-progress absolute bottom-6 left-[5.5vw] hidden h-px w-[89vw] origin-left bg-brandy motion-safe:lg:block"
        aria-hidden="true"
      />
    </section>
  );
}
