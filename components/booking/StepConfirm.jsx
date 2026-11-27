"use client";

import { useEffect } from "react";
import { Arrow } from "@/components/ArrowLink";
import { totalDuration } from "@/components/booking/BookingSummary";
import { useBooking } from "@/context/BookingContext";
import { useCart } from "@/context/CartContext";
import { formatDateLong, formatTime, isSlotAvailable } from "@/lib/booking";
import { formatDuration, formatPrice } from "@/lib/format";

const MESSAGES = {
  idle: "",
  sending: "Sending your request…",
  error: "Your request didn’t go through. Your selections are still here; please try again.",
  unconnected: "Online booking isn’t connected yet, so your request hasn’t been sent.",
};

function Block({ title, onEdit, children }) {
  return (
    <section data-step-item className="border-t border-ink/30 py-7 first:border-t-0 first:pt-0">
      <div className="flex items-center justify-between gap-4">
        <h3 className="eyebrow font-sans text-ink">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="min-h-11 cursor-pointer px-1 text-sm underline underline-offset-4"
          aria-label={`Edit ${title.toLowerCase()}`}
        >
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}

export default function StepConfirm({ onEdit }) {
  const { items, total } = useCart();
  const { date, time, details, status, submit, resetStatus } = useBooking();
  const duration = totalDuration(items);

  // A result from an earlier visit to this step no longer applies.
  useEffect(() => resetStatus(), [resetStatus]);

  const send = () => {
    // The chosen time may have passed while the page was open.
    if (!isSlotAvailable(date, time)) return onEdit(2);
    submit();
  };

  return (
    <div className="on-rose bg-rose px-6 py-8 text-ink sm:px-12 sm:py-12">
      <Block title="Treatments" onEdit={() => onEdit(1)}>
        <ul className="mt-2">
          {items.map((item) => (
            <li key={item.id} className="flex items-baseline justify-between gap-4 py-2">
              <span className="font-serif text-2xl leading-tight">
                {item.name}
                {item.quantity > 1 && ` × ${item.quantity}`}
              </span>
              <span className="whitespace-nowrap">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-baseline justify-between gap-4">
          <span className="eyebrow">
            Estimated total{duration ? ` · about ${formatDuration(duration)}` : ""}
          </span>
          <span className="text-2xl font-medium">{formatPrice(total)}</span>
        </p>
      </Block>

      <Block title="Date and time" onEdit={() => onEdit(2)}>
        <p className="mt-2 font-serif text-3xl leading-tight">
          {formatDateLong(date)}
          <br />
          {formatTime(time)}
        </p>
      </Block>

      <Block title="Your details" onEdit={() => onEdit(3)}>
        <dl className="mt-2 grid gap-x-8 gap-y-2 break-words sm:grid-cols-[6rem_1fr]">
          {[
            ["Name", details.name],
            ["Email", details.email],
            ["Phone", details.phone],
            ["Notes", details.notes],
          ]
            .filter(([, value]) => value.trim())
            .map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-sm font-medium">{label}</dt>
                <dd className="min-w-0 whitespace-pre-line">{value}</dd>
              </div>
            ))}
        </dl>
      </Block>

      <div data-step-item className="border-t border-ink/30 pt-8">
        <p className="text-sm">
          This sends a request. Your appointment is confirmed only when the salon contacts you, and
          nothing is charged now.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => onEdit(3)} className="btn btn-outline max-sm:w-full">
            Back
          </button>
          <button
            type="button"
            onClick={send}
            disabled={status === "sending"}
            className="btn btn-solid disabled:opacity-60 max-sm:order-first max-sm:w-full"
          >
            Send booking request
            <Arrow />
          </button>
        </div>
        <p role="status" className="mt-4 min-h-6 font-medium">
          {MESSAGES[status]}
        </p>
      </div>
    </div>
  );
}
