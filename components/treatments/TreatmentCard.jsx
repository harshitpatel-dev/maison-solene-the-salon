import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import ArrowLink from "@/components/ArrowLink";
import { formatDuration, formatPrice } from "@/lib/format";

/** A suggestion from another category. */
export default function TreatmentCard({ treatment }) {
  const { id, name, shortDescription, duration, price, image, alt } = treatment;

  return (
    <article className="tile flex h-full flex-col p-3 pb-6">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 768px) 46vw, 94vw"
          className="tile-image object-cover"
        />
      </div>
      <div className="flex grow flex-col px-2 pt-6">
        <p className="eyebrow">{treatment.categoryName}</p>
        <h3 className="mt-2 text-3xl leading-tight uppercase sm:text-4xl">{name}</h3>
        <p className="mt-3 max-w-md">{shortDescription}</p>
        <p className="mt-5 mb-5 text-lg font-medium">
          {[formatDuration(duration), formatPrice(price)].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
          <AddToCartButton id={id} name={name} className="max-[30rem]:w-full" />
          <ArrowLink href={treatment.categoryHref}>View {treatment.categoryName}</ArrowLink>
        </div>
      </div>
    </article>
  );
}
