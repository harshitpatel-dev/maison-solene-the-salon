"use client";

import { useRef } from "react";
import Image from "next/image";
import Breadcrumbs from "@/components/Breadcrumbs";
import SplitWords from "@/components/SplitWords";
import useGsapAnimations from "@/hooks/useGsapAnimations";

/** Deliberately compact, so the form is close at hand. */
export default function BookingHero() {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <section
      ref={ref}
      className="gutter grid gap-x-8 pt-28 pb-10 lg:grid-cols-12 lg:items-end lg:pt-28 lg:pb-12"
    >
      <div className="lg:col-span-8">
        <Breadcrumbs
          trail={[{ label: "Home", href: "/" }, { label: "Book an appointment" }]}
          className="intro-fade"
        />
        <p className="eyebrow intro-rise mt-6 text-brandy" style={{ "--delay": "0.2s" }}>
          Reservations
        </p>
        <h1 className="mt-4 text-[clamp(3rem,6vw,5.5rem)] leading-none tracking-[-0.015em]">
          <SplitWords text="Reserve your moment." />
        </h1>
        <p className="intro-rise mt-5 max-w-md" style={{ "--delay": "0.9s" }}>
          Choose your treatments, tell us when you would like to visit and how to reach you. We
          will take it from there.
        </p>
      </div>

      <div className="hidden lg:col-span-3 lg:col-start-10 lg:block">
        <div className="intro-mask relative ml-auto aspect-[5/6] max-h-[19rem] w-full max-w-64 overflow-hidden rounded-t-full">
          <Image
            src="/images/booking-hero.jpg"
            alt="Hands massaging a client’s forehead and temples"
            fill
            loading="eager"
            sizes="(min-width: 1024px) 30vw, 1px"
            className="hero-zoom object-cover"
          />
        </div>
      </div>
    </section>
  );
}
