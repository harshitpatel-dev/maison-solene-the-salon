"use client";

import { useRef } from "react";
import TreatmentCard from "@/components/treatments/TreatmentCard";
import useGsapAnimations from "@/hooks/useGsapAnimations";

export default function RelatedTreatments({ treatments }) {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} aria-labelledby="related-title" className="gutter section-space bg-cream">
      <header data-reveal-group>
        <p data-reveal className="eyebrow text-brandy">
          Beyond this collection
        </p>
        <h2 data-reveal id="related-title" className="display mt-5">
          You may also love
        </h2>
      </header>
      <ul data-reveal-group className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-20">
        {treatments.map((treatment, index) => (
          <li key={treatment.id} data-reveal className={index % 2 ? "md:mt-24" : ""}>
            <TreatmentCard treatment={treatment} />
          </li>
        ))}
      </ul>
    </section>
  );
}
