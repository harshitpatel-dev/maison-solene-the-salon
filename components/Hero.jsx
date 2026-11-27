"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap } from "@/lib/gsap";

const HEADLINE = ["Beauty is not created.", "It is revealed."];

const PETALS = [
  { className: "top-[18%] left-[44%] h-6 w-9", turn: "15deg", duration: "13s", delay: "0s" },
  { className: "top-[68%] left-[52%] h-10 w-14", turn: "-35deg", duration: "17s", delay: "-6s" },
  { className: "top-[30%] right-[7%] h-5 w-7", turn: "70deg", duration: "11s", delay: "-3s" },
];

export default function Hero() {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q, desktop }) => {
    if (!desktop) return;
    const scrollTrigger = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
    gsap.to(q(".hero-media"), { yPercent: 12, ease: "none", scrollTrigger });
    gsap.to(q(".hero-copy"), { y: -80, ease: "none", scrollTrigger: { ...scrollTrigger } });
  });

  let wordIndex = 0;

  return (
    <section
      ref={ref}
      id="home"
      className="relative flex min-h-svh flex-col overflow-hidden bg-cream lg:justify-center"
    >
      <div className="relative h-[48svh] min-h-72 [@media(max-width:63.99rem)_and_(max-height:43.75rem)]:h-[40svh] [@media(max-width:63.99rem)_and_(max-height:43.75rem)]:min-h-64 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[58%]">
        <div className="hero-media absolute inset-0">
          <Image
            src="/images/hero-portrait.jpg"
            alt="A woman in soft window light, her hands resting gently against her face"
            fill
            loading="eager"
            fetchPriority="high"
            quality={85}
            sizes="(min-width: 1024px) 100vw, 200vw"
            className="hero-zoom object-cover object-[50%_30%]"
          />
        </div>
        {/* Melts the photograph into the cream canvas. */}
        <div className="absolute inset-0 -bottom-0.5 bg-gradient-to-t from-cream via-transparent via-30% to-transparent lg:bg-gradient-to-r lg:via-cream/0 lg:via-40%" />
        <span className="veil -right-[10%] bottom-[-8%] h-[45%] w-[75%]" aria-hidden="true" />
      </div>

      {PETALS.map(({ className, turn, duration, delay }) => (
        <span
          key={className}
          aria-hidden="true"
          className={`petal hidden lg:block ${className}`}
          style={{ "--turn": turn, "--duration": duration, "--delay": delay }}
        />
      ))}

      <div className="hero-copy gutter relative z-10 -mt-5 pb-20 [@media(max-height:43.75rem)]:pb-16 lg:mt-0 lg:w-[56%] lg:pt-24 lg:pb-20">
        <p className="eyebrow intro-fade text-brandy" style={{ "--delay": "0.2s" }}>
          Luxury beauty salon &amp; skin atelier
        </p>

        <h1 className="mt-4 text-[clamp(3.25rem,min(7.4vw,12.5svh),8.5rem)] leading-[0.98] tracking-[-0.02em]">
          {HEADLINE.map((line, lineIndex) => (
            <span key={line} className={`block ${lineIndex === 1 ? "italic font-light" : ""}`}>
              {line.split(" ").map((word) => (
                <span key={word}>
                  <span className="word" style={{ "--i": wordIndex++ }}>
                    <span>{word}</span>
                  </span>{" "}
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="intro-rise mt-6 lg:mt-[min(2.25rem,3svh)]" style={{ "--delay": "1.1s" }}>
          <p className="max-w-md">
            Discover a more personal approach to beauty. Thoughtful treatments, timeless rituals,
            and moments dedicated entirely to you.
          </p>
          <ArrowLink href="/#experience" className="mt-[min(1.5rem,2svh)]">
            Discover the experience
          </ArrowLink>
        </div>
      </div>

      <div
        className="intro-fade gutter absolute bottom-7 left-0 z-10 flex items-center gap-4 text-brandy"
        style={{ "--delay": "1.7s" }}
        aria-hidden="true"
      >
        <span className="eyebrow">Scroll to discover</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}
