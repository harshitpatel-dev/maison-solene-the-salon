"use client";

import { useRef } from "react";
import Image from "next/image";
import useGsapAnimations from "@/hooks/useGsapAnimations";

function Picture({ image, className, sizes, parallax }) {
  return (
    <div data-mask className={`relative overflow-hidden ${className}`}>
      {/* The inner layer drifts; the mask reveal acts on the frame around it. */}
      <div className="absolute inset-x-0 -inset-y-[8%]" data-parallax={parallax}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}

function Words({ category, className = "" }) {
  return (
    <div data-reveal-group className={className}>
      <p data-reveal className="eyebrow">
        {category.name}
      </p>
      <h2 data-reveal className="mt-6 text-[clamp(2.75rem,7.5vw,4.5rem)] leading-[1.02] text-current lg:text-[clamp(2.75rem,5.6vw,6rem)]">
        {category.storyHeading}
      </h2>
      <p data-reveal className="mt-7 max-w-md text-lg">
        {category.storyDescription}
      </p>
    </div>
  );
}

/** Skin: an asymmetric collage around one large facial. */
function Collage({ category }) {
  const [main, second, third] = category.storyImages;
  return (
    <div className="on-rose gutter section-space bg-rose text-ink [&_h2]:text-brandy">
      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <Words category={category} className="lg:col-span-5 lg:self-center" />
        <Picture image={main} parallax="5" sizes="(min-width: 1024px) 55vw, 94vw"
          className="aspect-[4/3] lg:col-span-7" />
        <Picture image={second} parallax="4" sizes="(min-width: 1024px) 40vw, 60vw"
          className="aspect-square w-4/5 lg:col-span-4 lg:col-start-2 lg:w-auto" />
        <Picture image={third} parallax="6" sizes="(min-width: 1024px) 28vw, 50vw"
          className="aspect-[4/5] w-3/5 justify-self-end rounded-t-full lg:col-span-3 lg:col-start-8 lg:mt-24 lg:w-auto lg:justify-self-stretch" />
      </div>
    </div>
  );
}

const STAGGER = ["lg:mt-24", "", "lg:mt-40"];

/** Beauty: a dark, staggered triptych of close-ups. */
function Triptych({ category }) {
  return (
    <div className="on-dark gutter section-space bg-brandy text-ivory">
      <Words category={category} className="mx-auto flex max-w-4xl flex-col items-center text-center" />
      <ul className="mt-16 grid gap-6 sm:grid-cols-3 lg:mt-20">
        {category.storyImages.map((image, index) => (
          <li key={image.src} className={STAGGER[index]}>
            <figure>
              <Picture image={image} parallax="5" sizes="(min-width: 640px) 32vw, 94vw"
                className="aspect-[3/4]" />
              <figcaption className="mt-4 font-serif text-3xl italic">{image.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Body: a full-width scene with the words resting over its lower edge. */
function Immersive({ category }) {
  const [main, second, third] = category.storyImages;
  return (
    <div className="bg-ivory pb-24 text-ink lg:pb-40 [&_h2]:text-brandy">
      <Picture image={main} parallax="7" sizes="(max-width: 767px) 180vw, 100vw"
        className="h-[70svh] min-h-96 lg:h-[100svh]" />
      <div className="gutter grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="relative -mt-16 bg-cream px-6 py-12 sm:px-12 lg:col-span-6 lg:-mt-48 lg:self-start lg:p-16">
          <Words category={category} />
        </div>
        <Picture image={second} parallax="4" sizes="(min-width: 1024px) 28vw, 60vw"
          className="aspect-[4/5] w-4/5 lg:col-span-3 lg:col-start-7 lg:mt-24 lg:w-auto" />
        <Picture image={third} parallax="6" sizes="(min-width: 1024px) 28vw, 50vw"
          className="aspect-square w-3/5 justify-self-end lg:col-span-3 lg:mt-56 lg:w-auto lg:justify-self-stretch" />
      </div>
    </div>
  );
}

const STORIES = { "skin-ritual": Collage, "beauty-edit": Triptych, "body-escape": Immersive };

export default function TreatmentStory({ category }) {
  const ref = useRef(null);
  useGsapAnimations(ref);
  const Story = STORIES[category.slug] ?? Collage;

  return (
    <section ref={ref} aria-label={category.storyHeading}>
      <Story category={category} />
    </section>
  );
}
