// All page copy and image paths live here, so edits don't require touching components.

export const BRAND = {
  name: "MAISON SOLÈNE",
  tagline: "The art of becoming your most beautiful self.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Our Philosophy", href: "/#philosophy" },
  {
    label: "Treatments",
    href: "/treatments",
    children: [
      { label: "All Treatments", href: "/treatments" },
      { label: "The Skin Ritual", href: "/treatments/skin-ritual" },
      { label: "The Beauty Edit", href: "/treatments/beauty-edit" },
      { label: "The Body Escape", href: "/treatments/body-escape" },
    ],
  },
  { label: "The Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const FOOTER_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Treatments", href: "/treatments" },
  { label: "About", href: "/#philosophy" },
  { label: "Contact", href: "/#contact" },
];

// Add real profile URLs here. Entries without a URL render as plain text.
export const SOCIAL_LINKS = [
  { label: "Instagram", href: "" },
  { label: "Pinterest", href: "" },
];

// Replace before launch.
export const VISIT = {
  address: "Address to be confirmed",
  hours: "Opening hours to be confirmed",
};

export const TREATMENTS = [
  {
    number: "01",
    title: "The Skin Ritual",
    href: "/treatments/skin-ritual",
    category: "Facials · Skincare · Glow",
    description:
      "Thoughtful skincare experiences designed to restore your natural radiance.",
    services: ["Signature facials", "Hydrating treatments", "Skin rejuvenation"],
    image: "/images/treatment-skin.jpg",
    alt: "A woman receiving a facial mask, surrounded by candles and white blossoms",
  },
  {
    number: "02",
    title: "The Beauty Edit",
    href: "/treatments/beauty-edit",
    category: "Makeup · Brows · Lashes",
    description:
      "Refined beauty services that enhance what makes you uniquely beautiful.",
    services: ["Soft glam makeup", "Brow shaping", "Lash treatments"],
    image: "/images/treatment-beauty.jpg",
    alt: "Close portrait of a woman with soft, natural makeup and defined brows",
  },
  {
    number: "03",
    title: "The Body Escape",
    href: "/treatments/body-escape",
    category: "Massage · Body Care · Relaxation",
    description:
      "An invitation to slow down, unwind, and reconnect with yourself.",
    services: ["Relaxing massages", "Body polishing", "Nourishing rituals"],
    image: "/images/treatment-body.jpg",
    alt: "A therapist giving a massage in a warm, sunlit treatment room",
  },
];

export const RITUAL_MOMENTS = [
  {
    number: "01",
    title: "The Arrival",
    text: "Leave the outside world behind. Enter a space designed for calm, comfort and connection.",
    image: "/images/ritual-arrival.jpg",
    alt: "A rose-brown salon interior with an arched mirror and a velvet chair",
  },
  {
    number: "02",
    title: "The Ritual",
    text: "Every touch and technique is selected with intention, care and attention to detail.",
    image: "/images/ritual-treatment.jpg",
    alt: "A facial mask being brushed onto a relaxed client",
  },
  {
    number: "03",
    title: "The Afterglow",
    text: "Leave feeling refreshed, restored and beautifully yourself.",
    image: "/images/ritual-afterglow.jpg",
    alt: "A woman with glowing skin resting her chin on her hands",
  },
];

export const EXPERIENCE_FEATURES = [
  {
    title: "The Space",
    text: "A calm and intimate environment designed around you.",
    image: "/images/experience-space.jpg",
    alt: "A bright blush-toned salon with arched mirrors",
  },
  {
    title: "The Expertise",
    text: "Thoughtful techniques and personalised attention.",
    image: "/images/experience-expertise.jpg",
    alt: "A therapist's hands massaging a client's face",
  },
  {
    title: "The Details",
    text: "Little touches that make every visit special.",
    image: "/images/experience-details.jpg",
    alt: "A candle, facial oil, folded towels and a bowl of cream on marble",
  },
];
