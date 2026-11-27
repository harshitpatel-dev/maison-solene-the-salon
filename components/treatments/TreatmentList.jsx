"use client";

import { useRef } from "react";
import TreatmentListItem from "@/components/treatments/TreatmentListItem";
import useGsapAnimations from "@/hooks/useGsapAnimations";

/** The complete menu for a category. Add treatments in data/treatments.js. */
export default function TreatmentList({ category }) {
  const ref = useRef(null);
  useGsapAnimations(ref);
  const showDuration = category.treatments.some((treatment) => treatment.duration);
  const tone = category.slug === "skin-ritual" ? "bg-cream" : "bg-ivory";

  return (
    <section ref={ref} id="menu" aria-labelledby="menu-title" className={`gutter section-space ${tone}`}>
      <header data-reveal-group className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p data-reveal className="eyebrow text-brandy">
            The menu
          </p>
          <h2 data-reveal id="menu-title" className="display mt-5">
            Choose your ritual
          </h2>
        </div>
        <p data-reveal className="max-w-xs text-sm">
          {category.treatments.length} treatments in {category.name}. Prices are indicative.
        </p>
      </header>

      <ul className="mt-14 border-b border-brandy/25 lg:mt-20">
        {category.treatments.map((treatment) => (
          <li key={treatment.id} data-reveal-group className="border-t border-brandy/25">
            <div data-reveal>
              <TreatmentListItem treatment={treatment} showDuration={showDuration} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
