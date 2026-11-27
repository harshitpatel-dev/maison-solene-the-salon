import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import { formatDuration, formatPrice } from "@/lib/format";

/**
 * One line of the treatment menu. Columns on desktop; on small screens the
 * duration, price and button drop below the description.
 */
export default function TreatmentListItem({ treatment, showDuration }) {
  const { id, name, shortDescription, duration, price, image, alt } = treatment;
  const columns = showDuration
    ? "lg:grid-cols-[11rem_minmax(0,1fr)_5.5rem_6.5rem_auto]"
    : "lg:grid-cols-[11rem_minmax(0,1fr)_6.5rem_auto]";

  return (
    <article
      className={`menu-row grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-x-4 gap-y-4 py-6 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-x-6 lg:items-center lg:gap-x-8 lg:px-4 ${columns}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden sm:row-span-2 lg:row-span-1 lg:aspect-square">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 11rem, (min-width: 640px) 9rem, 5.5rem"
          className="menu-image object-cover"
        />
      </div>

      <div>
        <h3 className="text-[1.625rem] leading-tight sm:text-4xl">{name}</h3>
        <p className="mt-2 max-w-md text-[0.9375rem]">{shortDescription}</p>
      </div>

      <div className="col-span-2 flex flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-1 sm:col-start-2 lg:contents">
        {showDuration && (
          <p className="text-xs tracking-[2px] uppercase">{formatDuration(duration)}</p>
        )}
        <p className="text-lg font-medium lg:text-right">{formatPrice(price)}</p>
        <AddToCartButton id={id} name={name} className="ml-auto max-[30rem]:w-full lg:ml-0" />
      </div>
    </article>
  );
}
