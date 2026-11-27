"use client";

import { useRef } from "react";
import Image from "next/image";
import BookingButton from "@/components/BookingButton";
import Newsletter from "@/components/Newsletter";
import useGsapAnimations from "@/hooks/useGsapAnimations";

export default function FinalCta() {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section ref={ref} id="contact" className="on-rose gutter section-space bg-rose text-center">
      <div data-reveal-group className="flex flex-col items-center">
        <div
          data-reveal
          className="relative aspect-[4/5] w-52 overflow-hidden rounded-t-full sm:w-64"
        >
          <Image
            src="/images/final-cta.jpg"
            alt="A woman holding flowing ivory satin in warm sunlight"
            fill
            sizes="(min-width: 640px) 24rem, 20rem"
            className="object-cover object-[40%_50%]"
          />
        </div>
        <h2 data-reveal className="display mt-12 max-w-[13ch]">
          Find the ritual that feels like you.
        </h2>
        <p data-reveal className="mt-7 max-w-md">
          Your time. Your beauty. Your moment. Begin your MAISON SOLÈNE experience.
        </p>
        <div data-reveal className="mt-9">
          <BookingButton />
        </div>
      </div>

      <div data-reveal-group className="mt-20 border-t border-ink/25 pt-16">
        <div data-reveal>
          <Newsletter />
        </div>
      </div>
    </section>
  );
}
