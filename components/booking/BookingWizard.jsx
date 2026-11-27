"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { CircleAlert } from "lucide-react";
import { Arrow } from "@/components/ArrowLink";
import BookingProgress from "@/components/booking/BookingProgress";
import BookingSummary from "@/components/booking/BookingSummary";
import StepConfirm from "@/components/booking/StepConfirm";
import StepDateTime from "@/components/booking/StepDateTime";
import StepDetails from "@/components/booking/StepDetails";
import StepTreatment from "@/components/booking/StepTreatment";
import SmartLink from "@/components/SmartLink";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { BOOKING_ENDPOINT, useBooking } from "@/context/BookingContext";
import { useCart } from "@/context/CartContext";
import { formatDateLong, formatTime, furthestStep } from "@/lib/booking";
import { formatPrice } from "@/lib/format";
import { gsap, MEDIA, ScrollTrigger, useGSAP } from "@/lib/gsap";

const STEPS = [
  { label: "Treatments", title: "Choose your treatments" },
  { label: "Date & time", title: "Pick a moment" },
  { label: "Details", title: "How can we reach you?" },
  { label: "Confirm", title: "Review your request" },
];

const FORM_ID = "booking-details";
const urlFor = (step) => (step === 1 ? "/booking" : `/booking?step=${step}`);

export default function BookingWizard() {
  const requested = Number(useSearchParams().get("step")) || 1;
  const { ready, items, count, total } = useCart();
  const { date, time, details, receipt: lastReceipt, dismissReceipt } = useBooking();
  const lenis = useSmoothScroll();
  // A new selection means a new booking, so an earlier confirmation steps aside.
  const receipt = items.length === 0 ? lastReceipt : null;

  const furthest = furthestStep({ items, date, time, details });
  const step = Math.min(Math.max(Math.trunc(requested), 1), furthest);
  const view = receipt ? "sent" : step;

  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  const previous = useRef(null);

  useEffect(() => {
    if (lastReceipt && items.length > 0) dismissReceipt();
  }, [lastReceipt, items.length, dismissReceipt]);

  // Keep the address truthful when it asks for a step that isn't available.
  useEffect(() => {
    // After sending, the old step number no longer means anything.
    const expected = receipt ? 1 : step;
    if (ready && requested !== expected) window.history.replaceState(null, "", urlFor(expected));
  }, [ready, receipt, requested, step]);

  // On each change of step: return to the top of the form and move focus to its heading.
  useEffect(() => {
    if (!ready) return;
    const changed = previous.current !== null && previous.current !== view;
    previous.current = view;

    const frame = requestAnimationFrame(() => {
      lenis?.resize();
      ScrollTrigger.refresh();
      if (!changed) return;
      headingRef.current?.focus({ preventScroll: true });
      // The offset leaves room for the fixed header.
      lenis?.scrollTo(rootRef.current, { offset: -60, force: true, duration: 0.9 });
    });
    return () => cancelAnimationFrame(frame);
  }, [view, ready, lenis]);

  // The incoming step drifts in from the direction of travel.
  const lastView = useRef(1);
  useGSAP(
    () => {
      if (!ready) return;
      const backwards = typeof view === "number" && view < lastView.current;
      lastView.current = typeof view === "number" ? view : 4;

      gsap.matchMedia().add(MEDIA.motion, () => {
        gsap.from("[data-step-item]", {
          opacity: 0,
          x: backwards ? -28 : 28,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.07,
          clearProps: "transform,opacity",
        });
      });
    },
    { scope: panelRef, dependencies: [view, ready], revertOnUpdate: true },
  );

  const goTo = (next) => window.history.pushState(null, "", urlFor(next));

  const startAgain = () => {
    dismissReceipt();
    goTo(1);
  };

  const canContinue = step === 1 ? items.length > 0 : step === 2 ? furthest > 2 : true;
  const hint =
    step === 1 && !canContinue
      ? "Choose a treatment."
      : step === 2 && !canContinue
        ? "Choose date and time."
        : "";

  return (
    <section
      ref={rootRef}
      aria-label="Booking form"
      className="gutter min-h-svh bg-ivory pt-8 pb-24 lg:pt-12 lg:pb-32"
    >
      {!ready ? (
        <p role="status">Loading your selection…</p>
      ) : (
        <div ref={panelRef}>
          {receipt ? (
            <div className="mx-auto max-w-2xl py-12 text-center">
              <span data-step-item className="mx-auto mb-8 block h-16 w-px bg-brandy/60" />
              <h2 data-step-item ref={headingRef} tabIndex={-1} className="display outline-none">
                Your request has been sent.
              </h2>
              <p data-step-item className="mx-auto mt-8 max-w-md text-lg">
                Thank you, {receipt.name}. You asked for {formatDateLong(receipt.date)} at{" "}
                {formatTime(receipt.time)}. Your appointment is confirmed only when the salon
                contacts you.
              </p>
              <div data-step-item className="mt-10 flex flex-wrap justify-center gap-5">
                <SmartLink href="/" className="btn btn-solid">
                  Return home
                  <Arrow />
                </SmartLink>
                <button type="button" onClick={startAgain} className="btn btn-outline">
                  Make another request
                </button>
              </div>
            </div>
          ) : (
            <>
              {!BOOKING_ENDPOINT && (
                <p className="mb-6 flex items-start gap-2 text-sm text-brandy">
                  <CircleAlert size={16} className="mt-1 flex-none" aria-hidden="true" />
                  Preview: online booking isn’t connected yet, so requests can’t be sent.
                </p>
              )}
              <BookingProgress steps={STEPS} current={step} furthest={furthest} onSelect={goTo} />

              <div className="mt-8 grid gap-x-8 lg:mt-10 lg:grid-cols-12">
                <div className={step === 4 ? "lg:col-span-8 lg:col-start-3" : "lg:col-span-7"}>
                  <header data-step-item className="mb-7">
                    <p className="eyebrow text-brandy">
                      Step {step} of {STEPS.length}
                    </p>
                    <h2
                      ref={headingRef}
                      tabIndex={-1}
                      className="mt-2 text-[clamp(2.25rem,min(4.4vw,7.5svh),3.75rem)] leading-[1.05] outline-none"
                    >
                      {STEPS[step - 1].title}
                    </h2>
                  </header>

                  {step === 1 && <StepTreatment />}
                  {step === 2 && <StepDateTime />}
                  {step === 3 && <StepDetails formId={FORM_ID} onValid={() => goTo(4)} />}
                  {step === 4 && <StepConfirm onEdit={goTo} />}

                  {step < 4 && (
                    <div className="sticky bottom-0 z-20 -mx-2 mt-10 flex items-center justify-between gap-3 border-t border-brandy/30 bg-ivory px-2 py-3 sm:py-4">
                      <p className="min-w-0 text-sm leading-snug" aria-live="polite">
                        <span className="block font-medium sm:inline">{formatPrice(total)}</span>
                        <span className="block sm:ml-2 sm:inline">
                          {count} {count === 1 ? "treatment" : "treatments"}
                        </span>
                        {hint && <span className="block text-brandy">{hint}</span>}
                      </p>
                      <div className="flex flex-none items-center gap-2 sm:gap-3">
                        {step > 1 && (
                          <button
                            type="button"
                            onClick={() => goTo(step - 1)}
                            className="btn btn-outline max-sm:px-4 max-sm:tracking-[1px]"
                          >
                            Back
                          </button>
                        )}
                        <button
                          // A new element per step, so a click can't carry into the next form.
                          key={step}
                          type={step === 3 ? "submit" : "button"}
                          form={step === 3 ? FORM_ID : undefined}
                          onClick={step === 3 ? undefined : () => goTo(step + 1)}
                          disabled={!canContinue}
                          className="btn btn-solid disabled:cursor-not-allowed disabled:opacity-45 max-sm:px-4 max-sm:tracking-[1px] max-sm:[&_svg]:hidden"
                        >
                          Continue
                          <Arrow />
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {step < 4 && (
                  <aside aria-label="Appointment summary" className="hidden lg:col-span-4 lg:col-start-9 lg:block">
                    <div className="sticky top-24">
                      <BookingSummary />
                    </div>
                  </aside>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </section>
  );
}
