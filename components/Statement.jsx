"use client";

import { useRef } from "react";
import Image from "next/image";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap } from "@/lib/gsap";

const HOME = {
  label: "Our promise",
  lines: ["“Not here to change", "who you are.", "Here to celebrate", "who you are.”"],
  signature: "Maison Solène — A more personal kind of beauty.",
  image: {
    src: "/images/statement.jpg",
    alt: "A woman wrapped in flowing sheer peach fabric against a warm terracotta backdrop",
    className: "object-[40%_25%] md:object-[50%_25%]",
  },
};

export default function Statement({
  label = HOME.label,
  lines = HOME.lines,
  signature = HOME.signature,
  image = HOME.image,
}) {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q }) => {
    gsap.fromTo(
      q(".statement-image"),
      { scale: 1.2 },
      {
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true },
      },
    );

    gsap
      .timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: { trigger: ref.current, start: "top 55%", end: "bottom bottom", scrub: 0.8 },
      })
      .from(q(".statement-overlay"), { opacity: 0, duration: 1.2 })
      .from(q(".statement-line"), { yPercent: 115, duration: 1, stagger: 0.6 }, 0.5)
      .from(q(".statement-signature"), { opacity: 0, y: 20, duration: 0.8 })
      .to({}, { duration: 1 }); // Hold the finished statement before moving on.
  });

  return (
    // The tall section plus sticky frame keeps the words centred while scrolling.
    <section ref={ref} aria-label={label} className="relative h-svh motion-safe:h-[240svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden bg-brandy">
        <div className="statement-image absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            quality={85}
            sizes="(max-width: 767px) 260vw, 100vw"
            className={`object-cover ${image.className ?? ""}`}
          />
        </div>
        <div className="statement-overlay absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(48_37_34/0.62),rgb(60_32_24/0.46))]" />

        <div className="gutter relative text-center text-ivory">
          <h2 className="text-[clamp(2.5rem,min(7.2vw,12svh),7.5rem)] leading-[1.04] text-ivory">
            {lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <span className="statement-line block">{line}</span>{" "}
              </span>
            ))}
          </h2>
          <p className="statement-signature eyebrow mx-auto mt-8 max-w-xs sm:max-w-none">
            {signature}
          </p>
        </div>
      </div>
    </section>
  );
}
