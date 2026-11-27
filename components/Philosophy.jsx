"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap } from "@/lib/gsap";

export default function Philosophy() {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q }) => {
    // The photograph opens out from a small rounded window into its arch.
    gsap.fromTo(
      q(".mask"),
      { clipPath: "inset(22% 24% 22% 24% round 400px 400px 400px 400px)" },
      {
        clipPath: "inset(0% 0% 0% 0% round 400px 400px 6px 6px)",
        duration: 1.8,
        ease: "power3.inOut",
        scrollTrigger: { trigger: q(".mask")[0], start: "top 78%", once: true },
      },
    );
  });

  return (
    <section ref={ref} id="philosophy" className="gutter section-space">
      <div className="grid items-center gap-y-20 lg:grid-cols-12 lg:gap-x-8">
        <div className="relative mr-10 sm:mr-24 lg:col-span-6 lg:mr-12">
          <div className="mask relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-md">
            <div className="absolute inset-x-0 -inset-y-[7%]" data-parallax="5">
              <Image
                src="/images/philosophy-portrait.jpg"
                alt="A woman with closed eyes, cupping her face in her hands in soft daylight"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 aspect-[2/3] w-[32%] overflow-hidden border-8 border-cream sm:-right-20 lg:-right-14">
            <Image
              src="/images/philosophy-silk.jpg"
              alt="Blush silk draped over a white plinth"
              fill
              sizes="(min-width: 1024px) 18vw, 32vw"
              className="object-cover"
            />
          </div>
        </div>

        <div data-reveal-group className="lg:col-span-5 lg:col-start-8">
          <p data-reveal className="eyebrow text-brandy">
            The Maison Solène philosophy
          </p>
          <span data-line className="mt-6 block h-px w-24 bg-brandy" />
          <h2
            data-reveal
            className="mt-8 text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.08]"
          >
            “Beauty is more than appearance. It is a feeling, a ritual, a moment of belonging to
            yourself.”
          </h2>
          <p data-reveal className="mt-8 max-w-md">
            We believe true beauty begins with care. Every detail, every treatment, every touch is
            thoughtfully designed to celebrate your individuality and bring you closer to your most
            confident self.
          </p>
          <div data-reveal className="mt-8">
            <ArrowLink href="/#ritual">Discover our philosophy</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
