"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowLink from "@/components/ArrowLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const MOMENTS = [
  {
    title: "Restore.",
    text: "Quiet, attentive facials for skin that is asking for a little more care.",
    image: "/images/treatments/gold-mask.jpg",
    alt: "A golden mask being brushed onto a client’s face by candlelight",
    href: "/treatments/skin-ritual",
    link: "The Skin Ritual",
  },
  {
    title: "Enhance.",
    text: "Makeup, brows and lashes refined to bring your own features forward.",
    image: "/images/treatments/eyes.jpg",
    alt: "A woman framing her eye with her fingers",
    href: "/treatments/beauty-edit",
    link: "The Beauty Edit",
  },
  {
    title: "Unwind.",
    text: "Massage and body rituals that give the whole of you permission to rest.",
    image: "/images/treatments/shoulder.jpg",
    alt: "A woman resting her hands on her shoulder",
    href: "/treatments/body-escape",
    link: "The Body Escape",
  },
];

/** Three editorial moments: pinned horizontal scroll on desktop, stacked elsewhere. */
export default function RitualMoments() {
  const ref = useRef(null);

  useGsapAnimations(ref, ({ q, desktop }) => {
    const moments = q(".moment");

    if (!desktop) {
      moments.forEach((moment) => {
        gsap.from(moment.children, {
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: moment, start: "top 82%", once: true },
        });
      });
      return;
    }

    const section = ref.current;
    const track = q(".moments-track")[0];
    section.dataset.horizontal = "";
    const distance = () => track.scrollWidth - window.innerWidth;

    const slide = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        refreshPriority: 1,
      },
    });

    moments.forEach((moment) => {
      // The picture drifts inside its frame as the frame crosses the screen.
      gsap.fromTo(
        moment.querySelector("img"),
        { scale: 1.16, xPercent: -6 },
        {
          scale: 1.16,
          xPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: moment,
            containerAnimation: slide,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        },
      );
    });

    ScrollTrigger.refresh();

    return () => {
      delete section.dataset.horizontal;
      gsap.set([track, ...q(".moment > *, .moment img")], { clearProps: "transform,opacity" });
    };
  });

  return (
    <section ref={ref} className="moments on-rose overflow-x-clip bg-rose">
      <div className="moments-track">
        <header data-reveal-group className="moments-intro gutter pt-24 pb-16 lg:pt-36">
          <p data-reveal className="eyebrow">
            Discover your ritual
          </p>
          <h2 data-reveal className="display mt-6 max-w-[10ch]">
            A ritual for every version of you.
          </h2>
        </header>

        {MOMENTS.map((moment) => (
          <article key={moment.title} className="moment gutter flex flex-col gap-6 pb-20 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16">
            <div className="moment-media relative aspect-[4/3] overflow-hidden">
              <Image
                src={moment.image}
                alt={moment.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h3 className="text-[clamp(3.5rem,7vw,7rem)] leading-none font-light italic">
                {moment.title}
              </h3>
              <p className="mt-3 max-w-sm">{moment.text}</p>
              <ArrowLink href={moment.href} className="mt-2">
                {moment.link}
              </ArrowLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
