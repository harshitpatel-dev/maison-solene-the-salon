"use client";

import { useRef } from "react";
import Image from "next/image";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { EXPERIENCE_FEATURES } from "@/lib/content";

const LAYOUT = [
  { column: "md:col-span-5", ratio: "aspect-square" },
  { column: "md:col-span-3 md:col-start-6 md:mt-40", ratio: "aspect-[4/5]" },
  { column: "md:col-span-4 md:col-start-9 md:mt-16", ratio: "aspect-[5/6]" },
];

export default function Experience() {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section
      ref={ref}
      id="experience"
      className="gutter section-space relative z-10 -mt-6 rounded-t-3xl bg-ivory"
    >
      <header data-reveal-group>
        <p data-reveal className="eyebrow text-brandy">
          The signature experience
        </p>
        <h2 data-reveal className="mt-6 max-w-[16ch] text-[clamp(2.5rem,5.4vw,5.5rem)] leading-[1.04]">
          “A space where every detail feels considered.”
        </h2>
      </header>

      <ul data-reveal-group className="mt-16 grid gap-y-16 md:grid-cols-12 md:gap-x-6 lg:mt-24 lg:gap-x-10">
        {EXPERIENCE_FEATURES.map((feature, index) => (
          <li key={feature.title} data-reveal className={LAYOUT[index].column}>
            <figure>
              <div className={`relative overflow-hidden ${LAYOUT[index].ratio}`}>
                <Image
                  src={feature.image}
                  alt={feature.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 94vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-6 border-t border-brandy/30 pt-5">
                <h3 className="text-3xl uppercase">{feature.title}</h3>
                <p className="mt-3 max-w-xs">{feature.text}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
