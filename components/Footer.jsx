"use client";

import { useRef } from "react";
import Link from "next/link";
import SmartLink from "@/components/SmartLink";
import useGsapAnimations from "@/hooks/useGsapAnimations";
import { BRAND, FOOTER_LINKS, SOCIAL_LINKS, VISIT } from "@/lib/content";

const linkClass = "inline-block py-1.5 underline-offset-4 hover:underline";

export default function Footer() {
  const ref = useRef(null);
  useGsapAnimations(ref);

  return (
    <footer ref={ref} className="gutter bg-cream pt-20 pb-8 text-brandy">
      <div data-reveal-group>
        <div data-reveal className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="max-w-sm font-serif text-2xl leading-snug italic">{BRAND.tagline}</p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow font-sans">Explore</h2>
            <ul className="mt-4">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className={linkClass}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow font-sans">Visit</h2>
            <address className="mt-4 text-ink not-italic">
              <p className="py-1.5">{VISIT.address}</p>
              <p className="py-1.5">{VISIT.hours}</p>
            </address>
          </div>

          <div className="lg:col-span-2">
            <h2 className="eyebrow font-sans">Follow</h2>
            <ul className="mt-4">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a href={social.href} target="_blank" rel="noreferrer" className={linkClass}>
                      {social.label}
                    </a>
                  ) : (
                    <span className="inline-block py-1.5">{social.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          data-reveal
          className="mt-16 border-y border-brandy/25 py-8 text-center font-serif text-[clamp(1.9rem,7.6vw,8.5rem)] leading-none tracking-[0.08em] whitespace-nowrap"
        >
          {BRAND.name}
        </p>

        <div
          data-reveal
          className="mt-6 flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <p>Copyright © 2026 {BRAND.name}</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className={linkClass}>
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
