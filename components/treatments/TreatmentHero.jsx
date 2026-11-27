"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import SplitWords from "@/components/SplitWords";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap } from "@/lib/gsap";

/*
 * One template, three compositions:
 *   skin-ritual  copy left, arched photograph right
 *   beauty-edit  photograph left, resting on a rose block
 *   body-escape  copy across the top, panoramic photograph below
 */
const LAYOUTS = {
  "skin-ritual": {
    section: "lg:grid lg:min-h-svh lg:grid-cols-12 lg:items-end lg:gap-x-8",
    copy: "gutter lg:col-span-6 lg:self-center lg:pr-0",
    media: "mt-12 px-5 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:pr-[clamp(1.25rem,5.5vw,6.5rem)] lg:pl-0",
    frame: "h-[62svh] min-h-80 rounded-t-full lg:h-[calc(100svh-7rem)]",
    sizes: "(min-width: 1024px) 60vw, 130vw",
  },
  "beauty-edit": {
    section: "lg:grid lg:min-h-svh lg:grid-cols-12 lg:items-center lg:gap-x-8",
    copy: "gutter lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pl-0",
    media: "relative mt-12 pr-8 pb-8 lg:col-span-6 lg:row-start-1 lg:mt-0 lg:pr-0 lg:pb-12",
    frame: "h-[58svh] min-h-80 lg:h-[min(74svh,50rem)]",
    sizes: "(min-width: 1024px) 90vw, 170vw",
    block: "absolute top-10 right-0 bottom-0 left-8 bg-rose lg:left-[18%] lg:-right-8",
    inner: "relative lg:mr-6",
  },
  "body-escape": {
    section: "flex flex-col lg:min-h-svh",
    title: "max-w-[18ch]",
    copy: "gutter grid gap-x-8 lg:grid-cols-12 lg:items-end",
    heading: "lg:col-span-7",
    aside: "lg:col-span-4 lg:col-start-9",
    media: "mt-12 flex grow flex-col",
    frame: "min-h-[48svh] grow",
    sizes: "100vw",
  },
};

export default function TreatmentHero({ category }) {
  const ref = useRef(null);
  const layout = LAYOUTS[category.slug] ?? LAYOUTS["skin-ritual"];
  const { heroImage } = category;

  useGsapAnimations(ref, ({ q, desktop }) => {
    if (!desktop) return;
    gsap.to(q(".hero-media"), {
      yPercent: 7,
      ease: "none",
      scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
    });
  });

  return (
    <section ref={ref} className={`overflow-hidden pt-28 lg:pt-28 ${layout.section}`}>
      <div className={layout.copy}>
        <div className={layout.heading}>
          <Breadcrumbs
            trail={[
              { label: "Home", href: "/" },
              { label: "Treatments", href: "/treatments" },
              { label: category.name },
            ]}
            className="intro-fade"
          />
          <p className="eyebrow intro-rise mt-8 text-brandy" style={{ "--delay": "0.2s" }}>
            {category.number} / {category.name}
          </p>
          <h1 className={`mt-5 text-[clamp(3rem,9.5vw,6rem)] leading-[1] tracking-[-0.02em] lg:text-[clamp(3rem,min(6.2vw,11svh),7.25rem)] ${layout.title ?? "max-w-[14ch]"}`}>
            <SplitWords text={category.heroHeading} />
          </h1>
        </div>
        <div
          className={`intro-rise mt-7 ${layout.aside ?? ""}`}
          style={{ "--delay": "1s" }}
        >
          <p className="max-w-md">{category.heroDescription}</p>
          <ArrowLink href="#menu" className="mt-5">
            Explore treatments
          </ArrowLink>
        </div>
      </div>

      <div className={layout.media}>
        {layout.block && <span className={layout.block} aria-hidden="true" />}
        <div
          className={`intro-mask relative overflow-hidden ${layout.frame} ${layout.inner ?? ""}`}
        >
          <div className="hero-media absolute inset-x-0 -inset-y-[8%]">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              fill
              loading="eager"
              fetchPriority="high"
              quality={85}
              sizes={layout.sizes}
              className="hero-zoom object-cover"
              style={{ objectPosition: heroImage.position }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
