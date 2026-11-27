"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import Breadcrumbs from "@/components/Breadcrumbs";
import SplitWords from "@/components/SplitWords";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap } from "@/lib/gsap";

/** Hero of the /treatments listing. */
export default function TreatmentsHero() {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q, desktop }) => {
    if (!desktop) return;
    const scrollTrigger = () => ({
      trigger: ref.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
    });
    gsap.to(q(".hero-media"), { yPercent: 7, ease: "none", scrollTrigger: scrollTrigger() });
    gsap.to(q(".hero-detail"), { y: -90, ease: "none", scrollTrigger: scrollTrigger() });
  });

  return (
    <section
      ref={ref}
      className="gutter grid items-center gap-y-12 overflow-hidden pt-28 pb-20 lg:min-h-svh lg:grid-cols-12 lg:gap-x-8 lg:pt-32"
    >
      <div className="lg:col-span-5">
        <Breadcrumbs
          trail={[{ label: "Home", href: "/" }, { label: "Treatments" }]}
          className="intro-fade"
        />
        <p className="eyebrow intro-rise mt-8 text-brandy" style={{ "--delay": "0.2s" }}>
          The Maison Solène experience
        </p>
        <h1 className="mt-5 text-[clamp(3.25rem,9.5vw,6rem)] lg:text-[clamp(3.25rem,min(6.6vw,12svh),7.75rem)] leading-[0.98] tracking-[-0.02em]">
          <SplitWords text="A little more time for yourself." />
        </h1>
        <div className="intro-rise mt-8" style={{ "--delay": "1.1s" }}>
          <p className="max-w-md">
            Explore thoughtfully curated beauty rituals, personalised treatments and moments
            designed entirely around you.
          </p>
          <ArrowLink href="#categories" className="mt-6">
            Explore our treatments
          </ArrowLink>
        </div>
      </div>

      <div className="relative lg:col-span-6 lg:col-start-7">
        <div className="intro-mask relative ml-auto h-[62svh] min-h-80 overflow-hidden rounded-tl-[10rem] lg:h-[min(76svh,52rem)] lg:rounded-tl-[16rem]">
          <div className="hero-media absolute inset-x-0 -inset-y-[8%]">
            <Image
              src="/images/treatments/facial-room.jpg"
              alt="A therapist giving a facial in a candlelit treatment room"
              fill
              loading="eager"
              fetchPriority="high"
              quality={85}
              sizes="(min-width: 1024px) 60vw, 130vw"
              className="hero-zoom object-cover object-[55%_50%]"
            />
          </div>
        </div>
        <div className="hero-detail absolute -bottom-10 -left-2 hidden aspect-[4/5] w-[28%] border-8 border-cream sm:block lg:-left-16">
          <div className="intro-rise relative size-full overflow-hidden" style={{ "--delay": "1.2s" }}>
            <Image
              src="/images/treatments/candle.jpg"
              alt="A lit candle and facial oil on marble"
              fill
              sizes="(min-width: 1024px) 15vw, 28vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
