"use client";

import { useRef } from "react";
import { Arrow } from "@/components/ArrowLink";
import SmartLink from "@/components/SmartLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";

export default function TreatmentCTA({ heading, copy, action, secondary }) {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} className="on-rose gutter section-space bg-rose text-center">
      <div data-reveal-group className="flex flex-col items-center">
        <span data-reveal className="mb-8 block h-16 w-px bg-brandy/70" aria-hidden="true" />
        <h2 data-reveal className="display max-w-[14ch]">
          {heading}
        </h2>
        <p data-reveal className="mt-7 max-w-md">
          {copy}
        </p>
        <div data-reveal className="mt-10 flex flex-col items-center gap-5">
          <SmartLink href={action.href} className="btn btn-solid">
            {action.label}
            <Arrow />
          </SmartLink>
          {secondary && (
            <SmartLink href={secondary.href} className="text-link">
              {secondary.label}
              <Arrow />
            </SmartLink>
          )}
        </div>
      </div>
    </section>
  );
}
