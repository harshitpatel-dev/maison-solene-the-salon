"use client";

import { useRef } from "react";
import Image from "next/image";
import useGsapAnimations from "@/hooks/useGsapAnimations";

const LAYOUTS = {
  "skin-ritual": {
    section: "bg-ivory",
    media: "lg:col-span-5",
    frame: "aspect-[4/5] rounded-t-full",
    copy: "lg:col-span-5 lg:col-start-7",
  },
  "beauty-edit": {
    section: "bg-cream",
    media: "lg:col-span-5 lg:col-start-8 lg:row-start-1",
    frame: "aspect-[3/4] rounded-full",
    copy: "lg:col-span-6 lg:row-start-1",
  },
  "body-escape": {
    section: "bg-cream",
    media: "lg:col-span-5 lg:col-start-2",
    frame: "aspect-[5/6] rounded-br-[12rem]",
    copy: "lg:col-span-4 lg:col-start-8",
  },
};

export default function CategoryPhilosophy({ category }) {
  const ref = useRef(null);
  useGsapAnimations(ref);
  const layout = LAYOUTS[category.slug] ?? LAYOUTS["skin-ritual"];

  return (
    <section ref={ref} className={`gutter section-space ${layout.section}`}>
      <div className="grid items-center gap-y-14 lg:grid-cols-12 lg:gap-x-8">
        <div className={layout.media}>
          <div
            data-mask
            className={`relative mx-auto max-w-md overflow-hidden lg:max-w-none ${layout.frame}`}
          >
            <Image
              src={category.philosophyImage.src}
              alt={category.philosophyImage.alt}
              fill
              sizes="(min-width: 1024px) 45vw, (min-width: 640px) 28rem, 94vw"
              className="object-cover"
            />
          </div>
        </div>

        <div data-reveal-group className={layout.copy}>
          <p data-reveal className="eyebrow text-brandy">
            Our approach
          </p>
          <span data-line className="mt-6 block h-px w-24 bg-brandy" />
          <h2 data-reveal className="mt-8 text-[clamp(2.5rem,5vw,5.25rem)] leading-[1.04]">
            {category.philosophyHeading}
          </h2>
          <p data-reveal className="mt-8 max-w-md text-lg">
            {category.philosophyDescription}
          </p>
        </div>
      </div>
    </section>
  );
}
