import AddToCartButton from "@/components/AddToCartButton";
import { formatDuration, formatPrice } from "@/lib/format";

/** A compact entry in a category's selection on the listing page. */
export default function FeaturedTreatment({ treatment }) {
  const { id, name, shortDescription, duration, price } = treatment;

  return (
    <article className="border-t border-ink/20 py-7">
      <h3 className="text-[1.75rem] leading-tight uppercase">{name}</h3>
      <p className="mt-2 max-w-md">{shortDescription}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="flex items-baseline gap-3">
          {duration && (
            <>
              <span className="text-xs tracking-[2px] uppercase">{formatDuration(duration)}</span>
              <span aria-hidden="true">·</span>
            </>
          )}
          <span className="text-lg font-medium">{formatPrice(price)}</span>
        </p>
        <AddToCartButton id={id} name={name} className="max-[30rem]:w-full" />
      </div>
    </article>
  );
}
