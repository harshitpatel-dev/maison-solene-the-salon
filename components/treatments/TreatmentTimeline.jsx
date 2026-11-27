"use client";

import { useRef } from "react";
import useGsapAnimations from "@/hooks/useGsapAnimations";

const STEPS = [
  { title: "Arrive", text: "Settle into your personal moment of calm." },
  { title: "Consult", text: "We take the time to understand your preferences." },
  { title: "Experience", text: "Enjoy a treatment thoughtfully selected for you." },
  { title: "Reconnect", text: "Leave feeling refreshed and restored." },
];

/** What to expect: a horizontal timeline on desktop, vertical on small screens. */
export default function TreatmentTimeline({ tone = "bg-ivory" }) {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} aria-labelledby="expect-title" className={`gutter section-space ${tone}`}>
      <header data-reveal-group>
        <p data-reveal className="eyebrow text-brandy">
          The experience
        </p>
        <h2 data-reveal id="expect-title" className="display mt-5">
          What to expect
        </h2>
      </header>

      <div className="relative mt-16 lg:mt-24">
        <span data-line className="absolute inset-x-0 top-0 hidden h-px bg-brandy/40 lg:block" />
        <ol data-reveal-group className="grid border-l border-brandy/40 lg:grid-cols-4 lg:gap-x-8 lg:border-l-0">
          {STEPS.map((step, index) => (
            <li key={step.title} data-reveal className="relative pb-12 pl-8 last:pb-0 lg:pt-10 lg:pb-0 lg:pl-0">
              <span
                className="absolute top-3 -left-[5px] size-[9px] rotate-45 bg-brandy lg:-top-[4px] lg:left-0"
                aria-hidden="true"
              />
              <span className="block font-serif text-5xl leading-none font-light text-brandy italic">
                0{index + 1}
              </span>
              <h3 className="mt-5 text-3xl uppercase">{step.title}</h3>
              <p className="mt-3 max-w-[18rem]">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
