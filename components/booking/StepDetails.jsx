"use client";

import { useState } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { validateDetails } from "@/lib/booking";

const FIELDS = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", maxLength: 80 },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", maxLength: 120 },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", maxLength: 25 },
];

/** Submitted by the wizard's Continue button through the form's id. */
export default function StepDetails({ formId, onValid }) {
  const { details, setDetails } = useBooking();
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validateDetails(details);

  const update = (event) => {
    const { name, value } = event.target;
    setDetails((current) => ({ ...current, [name]: value }));
  };

  const submit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    const invalid = FIELDS.find((field) => errors[field.name]);
    if (invalid) event.currentTarget.elements.namedItem(invalid.name).focus();
    else onValid();
  };

  return (
    <form id={formId} onSubmit={submit} noValidate className="max-w-xl space-y-8">
      {FIELDS.map((field) => {
        const error = (submitted || touched[field.name]) && errors[field.name];
        const id = `booking-${field.name}`;
        return (
          <div key={field.name} data-step-item>
            <label htmlFor={id} className="eyebrow block">
              {field.label}
            </label>
            <input
              {...field}
              id={id}
              required
              value={details[field.name]}
              onChange={update}
              onBlur={() =>
                details[field.name] &&
                setTouched((current) => ({ ...current, [field.name]: true }))
              }
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${id}-error` : undefined}
              className="field scroll-mt-28 scroll-mb-32"
            />
            {error && (
              <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-sm text-brandy">
                <CircleAlert size={16} className="mt-1 flex-none" aria-hidden="true" />
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div data-step-item>
        <label htmlFor="booking-notes" className="eyebrow block">
          Anything we should know? <span className="normal-case">(optional)</span>
        </label>
        <textarea
          id="booking-notes"
          name="notes"
          rows={3}
          maxLength={500}
          value={details.notes}
          onChange={update}
          className="field scroll-mt-28 scroll-mb-32 resize-y"
        />
      </div>

      <p data-step-item className="text-sm">
        Read our{" "}
        <Link href="/privacy" className="text-brandy underline underline-offset-4">
          privacy policy
        </Link>{" "}
        to see how your details are handled.
      </p>
    </form>
  );
}
