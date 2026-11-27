import { useBooking } from "@/context/BookingContext";
import { useCart } from "@/context/CartContext";
import { formatDateLong, formatTime } from "@/lib/booking";
import { formatDuration, formatPrice } from "@/lib/format";

/** Minutes in the salon, or null when any chosen treatment has no set duration. */
export function totalDuration(items) {
  if (!items.length || items.some((item) => !item.duration)) return null;
  return items.reduce((sum, item) => sum + item.duration * item.quantity, 0);
}

export default function BookingSummary() {
  const { items, total } = useCart();
  const { date, time } = useBooking();
  const duration = totalDuration(items);
  // Only a long list scrolls by itself. data-lenis-prevent also stops the page from
  // scrolling under the pointer, so it must not be set on anything that doesn't scroll.
  const long = items.length > 4;

  return (
    <div className="bg-rose p-8 text-ink">
      <h2 className="text-3xl">Your appointment</h2>

      {items.length === 0 ? (
        <p className="mt-4 text-sm">Your chosen treatments will appear here.</p>
      ) : (
        <ul
          data-lenis-prevent={long || undefined}
          className={`mt-5 border-t border-ink/25 ${long ? "max-h-[30svh] overflow-y-auto pr-2" : ""}`}
        >
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-4 border-b border-ink/25 py-3">
              <span>
                {item.name}
                {item.quantity > 1 && <span className="whitespace-nowrap"> × {item.quantity}</span>}
              </span>
              <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
      )}

      <dl className="mt-6 space-y-4">
        <div>
          <dt className="eyebrow">Preferred time</dt>
          <dd className="mt-1">
            {date && time ? `${formatDateLong(date)}, ${formatTime(time)}` : "Not chosen yet"}
          </dd>
        </div>
        {duration && (
          <div>
            <dt className="eyebrow">Treatment time</dt>
            <dd className="mt-1">About {formatDuration(duration)}</dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4 border-t border-ink/25 pt-5">
          <dt className="eyebrow">Estimated total</dt>
          <dd className="text-xl font-medium">{formatPrice(total)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-sm">Nothing is booked or charged until the salon confirms.</p>
    </div>
  );
}
