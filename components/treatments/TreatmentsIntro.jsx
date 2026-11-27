"use client";

import { useRef } from "react";
import SmartLink from "@/components/SmartLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";

export default function TreatmentsIntro({ categories }) {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} className="gutter section-space bg-ivory text-center">
      <div data-reveal-group className="mx-auto flex max-w-3xl flex-col items-center">
        <span data-reveal className="mb-8 block h-16 w-px bg-brandy/50" aria-hidden="true" />
        <p data-reveal className="eyebrow text-brandy">
          The art of self-care
        </p>
        <h2 data-reveal className="display mt-6">
          Every treatment begins with you.
        </h2>
        <p data-reveal className="mt-8 max-w-lg">
          Discover a collection of carefully considered treatments, each designed to celebrate your
          natural beauty and create a little space for yourself.
        </p>
      </div>

      <span data-line className="mx-auto mt-16 block h-px max-w-5xl bg-brandy/30" />
      <nav aria-label="Treatment categories">
        <ul data-reveal-group className="mx-auto grid max-w-5xl sm:grid-cols-3">
          {categories.map((category) => (
            <li key={category.id} data-reveal>
              <SmartLink
                href={`#${category.slug}`}
                className="group flex items-baseline justify-center gap-3 py-6 font-serif text-2xl text-brandy lg:text-3xl"
              >
                <span className="font-sans text-xs tracking-[2px]">{category.number}</span>
                <span className="underline decoration-transparent underline-offset-8 transition-colors duration-500 group-hover:decoration-current">
                  {category.name}
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
