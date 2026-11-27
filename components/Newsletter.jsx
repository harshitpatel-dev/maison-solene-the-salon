"use client";

import { useState } from "react";
import { Arrow } from "@/components/ArrowLink";

const ENDPOINT = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

const MESSAGES = {
  idle: "",
  sending: "Sending…",
  success: "Thank you. You’re on the list.",
  error: "That didn’t go through. Please try again.",
  unconnected: "Newsletter sign-up isn’t connected yet, so your email hasn’t been saved.",
};

export default function Newsletter() {
  const [status, setStatus] = useState("idle");

  const subscribe = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!ENDPOINT) return setStatus("unconnected");

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: new FormData(form).get("email") }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={subscribe} className="mx-auto w-full max-w-md">
      <h3 className="eyebrow font-sans text-ink">A little beauty in your inbox</h3>
      <p id="newsletter-help" className="mt-3 text-sm">
        Receive our latest rituals, beauty notes and exclusive updates.
      </p>
      <div className="mt-6 flex items-center border-b border-ink/60 focus-within:border-ink focus-within:shadow-[0_1px_0_var(--color-ink)]">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          aria-describedby="newsletter-help"
          className="min-h-12 w-full min-w-0 bg-transparent text-base placeholder:text-ink/75"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="flex min-h-12 cursor-pointer items-center gap-2 pl-4 text-[0.6875rem] font-medium tracking-[2px] uppercase disabled:opacity-50"
        >
          Join
          <Arrow />
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm">
        {MESSAGES[status]}
      </p>
    </form>
  );
}
