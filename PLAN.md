# MAISON SOLÈNE — Build Plan

Source brief: `readme.md`. Only change from the brief: **Next.js** replaces React + Vite.

## Stack

Next.js (App Router, JavaScript) · Tailwind CSS · GSAP + ScrollTrigger · Lenis · `next/font` (Cormorant Garamond, DM Sans) · `next/image` · Lucide icons

## Design system (from the brief)

| Token | Value | Use |
| --- | --- | --- |
| Warm Cream | `#F1E6D6` | Main canvas (60%) |
| Dusty Rose | `#C79A96` | Feature sections (30%) |
| Brandy Brown | `#7A3A29` | Headings, buttons, details (10%) |
| Ivory | `#FBF6EC` | Supporting background |
| Deep Ink | `#302522` | Supporting text (used for small text on Dusty Rose, for contrast) |

Square editorial layouts, generous negative space, no gradients-and-glitter salon styling.

## Phases

- [x] 1. Setup: project files, dependencies, tokens, fonts, images in `public/images`
- [x] 2. Foundations: smooth scrolling, GSAP setup, scroll-reveal hook, content file
- [x] 3. Navbar and Hero
- [x] 4. Philosophy and Treatments
- [x] 5. Ritual story (horizontal on desktop, vertical on mobile) and Statement
- [x] 6. Signature Experience, Final CTA, newsletter, Footer, legal placeholders
- [x] 7. Verification: production build, browser screenshots (desktop, tablet, mobile), reduced motion, fixes

## Phase 2 — Treatment pages (added 26 Nov 2026)

- [x] Shared layout for header, footer and cart; privacy and terms now use it
- [x] Treatment and category data, image crops from `dev-Images`
- [x] Cart (saved on the device; no checkout or payment), drawer and confirmations
- [x] Treatments dropdown in the navigation; route-change scroll handling
- [x] `/treatments` listing
- [x] Category template: skin-ritual, beauty-edit, body-escape
- [x] Verification across screen sizes, navigation, cart and reduced motion

## Phase 3 — Booking (added 27 Nov 2026)

- [x] `/booking`: treatments, date and time, details, confirm
- [x] Cart is the booking selection; step is in the address so Back works
- [x] Booking buttons in the header, homepage and cart lead to `/booking`
- [x] Verification: flow, keyboard, screen sizes, reduced motion, sending (mocked)

## Placeholders (needed before launch)

- Real prices, durations, treatment descriptions and bestseller choices
- Dedicated photography for body, brow and lash treatments

- Booking service (`NEXT_PUBLIC_BOOKING_ENDPOINT`) and real opening hours (`data/bookingSlots.js`)
- Newsletter service
- Address, opening hours, social links
- Privacy policy and terms text
- Licensed photography (`dev-Images` is for development only)

## Out of scope

Backend services, CMS, deployment.
