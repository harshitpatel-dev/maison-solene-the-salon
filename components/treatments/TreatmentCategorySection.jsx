"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import FeaturedTreatment from "@/components/treatments/FeaturedTreatment";
import useGsapAnimations from "@/hooks/useGsapAnimations";

// Each category block has its own composition on the same twelve-column grid.
const LAYOUTS = {
  "skin-ritual": {
    section: "bg-cream",
    media: "lg:col-span-6",
    frame: "aspect-[4/5] rounded-t-full",
    content: "lg:col-span-5 lg:col-start-8",
  },
  "beauty-edit": {
    section: "on-rose bg-rose",
    media: "lg:col-span-6 lg:col-start-7 lg:row-start-1",
    frame: "aspect-square",
    content: "lg:col-span-5 lg:col-start-1 lg:row-start-1",
    inset: "-bottom-12 -left-3 w-[46%] border-rose lg:-left-14",
  },
  "body-escape": {
    section: "bg-ivory",
    media: "lg:col-span-6 lg:-ml-[clamp(1.25rem,5.5vw,6.5rem)]",
    frame: "aspect-[4/5] lg:rounded-r-[14rem]",
    content: "lg:col-span-5 lg:col-start-8",
    inset: "-right-3 -bottom-12 w-[40%] border-ivory lg:-right-10",
  },
};

export default function TreatmentCategorySection({ category }) {
  const ref = useRef(null);
  useGsapAnimations(ref);
  const layout = LAYOUTS[category.slug] ?? LAYOUTS["skin-ritual"];
  const headingId = `${category.slug}-title`;

  return (
    <section
      ref={ref}
      id={category.slug}
      aria-labelledby={headingId}
      className={`gutter section-space ${layout.section}`}
    >
      <div className="grid gap-y-24 lg:grid-cols-12 lg:gap-x-8">
        <div className={`lg:sticky lg:top-28 lg:self-start ${layout.media}`}>
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div data-mask className={`relative overflow-hidden ${layout.frame}`}>
              <Image
                src={category.listingImage.src}
                alt={category.listingImage.alt}
                fill
                sizes="(min-width: 1024px) 55vw, (min-width: 640px) 36rem, 94vw"
                className="object-cover"
              />
            </div>
            {layout.inset && (
              <div className={`absolute aspect-[4/3] border-8 ${layout.inset}`} data-reveal-group>
                <div data-reveal className="relative size-full overflow-hidden">
                  <Image
                    src={category.detailImage.src}
                    alt={category.detailImage.alt}
                    fill
                    sizes="(min-width: 1024px) 26vw, 45vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className={layout.content}>
          <div data-reveal-group>
            <span
              data-reveal
              className="block font-serif text-[clamp(4.5rem,8vw,8rem)] leading-none font-light text-brandy italic"
              aria-hidden="true"
            >
              {category.number}
            </span>
            <h2
              data-reveal
              id={headingId}
              className="mt-4 text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[1.02]"
            >
              {category.name}
            </h2>
            <p data-reveal className="mt-6 max-w-md text-lg">
              {category.description}
            </p>
            <p data-reveal className="eyebrow mt-10 mb-4">
              Popular choices · {category.featuredTreatments.length} of{" "}
              {category.treatments.length} treatments
            </p>
          </div>

          <ul>
            {category.featuredTreatments.map((treatment) => (
              <li key={treatment.id} data-reveal-group>
                <div data-reveal>
                  <FeaturedTreatment treatment={treatment} />
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-ink/20 pt-8">
            <ArrowLink href={category.href}>{category.exploreLabel}</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
