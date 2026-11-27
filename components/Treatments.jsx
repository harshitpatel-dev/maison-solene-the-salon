"use client";

import { useRef } from "react";
import Image from "next/image";
import { Arrow } from "@/components/ArrowLink";
import SmartLink from "@/components/SmartLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { TREATMENTS } from "@/lib/content";

// Staggered heights keep the three columns editorial rather than a product grid.
const OFFSETS = ["", "lg:mt-24", "lg:mt-48"];

export default function Treatments() {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} id="treatments" className="gutter section-space pt-0">
      <header data-reveal-group className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p data-reveal className="eyebrow text-brandy">
            Our treatments
          </p>
          <h2 data-reveal className="display mt-5">
            The art of self-care
          </h2>
        </div>
        <span data-line className="hidden h-px bg-brandy/40 lg:col-span-4 lg:mb-5 lg:block" />
      </header>

      <ul data-reveal-group className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-24 lg:grid-cols-3">
        {TREATMENTS.map((treatment, index) => (
          <li key={treatment.number} data-reveal className={OFFSETS[index]}>
            <article className="card flex h-full flex-col p-3 pb-8">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={treatment.image}
                  alt={treatment.alt}
                  fill
                  sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 94vw"
                  className="card-image object-cover"
                />
              </div>

              <div className="flex grow flex-col px-3 pt-6">
                <span
                  className="card-number font-serif text-5xl font-light text-brandy italic"
                  aria-hidden="true"
                >
                  {treatment.number}
                </span>
                <h3 className="mt-3 text-3xl uppercase sm:text-4xl">{treatment.title}</h3>
                <p className="eyebrow mt-3 text-brandy">{treatment.category}</p>
                <p className="mt-5">{treatment.description}</p>
                <ul className="mt-6 mb-6 border-t border-ink/15">
                  {treatment.services.map((service) => (
                    <li key={service} className="border-b border-ink/15 py-3 text-sm">
                      {service}
                    </li>
                  ))}
                </ul>
                <SmartLink
                  href={treatment.href}
                  className="text-link mt-auto self-start"
                  aria-label={`Explore treatments: ${treatment.title}`}
                >
                  Explore treatments
                  <Arrow />
                </SmartLink>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
