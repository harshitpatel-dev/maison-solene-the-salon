import { TREATMENT_MENU } from "./treatments";

const img = (name) => `/images/treatments/${name}.jpg`;

const CATEGORIES = [
  {
    id: "skin-ritual",
    slug: "skin-ritual",
    name: "The Skin Ritual",
    number: "01",
    exploreLabel: "Explore all skin treatments",
    description: "Thoughtful skincare experiences designed to restore your natural radiance.",

    // /treatments block
    listingImage: { src: "/images/ritual-treatment.jpg", alt: "A facial mask being brushed onto a relaxed client" },
    detailImage: { src: img("serum"), alt: "Serum being dropped onto a client’s cheek" },

    // Category page
    heroHeading: "Let your natural radiance unfold.",
    heroDescription:
      "Thoughtfully curated facial treatments designed to nourish, restore and bring out your skin’s natural luminosity.",
    heroImage: { src: img("serum"), alt: "A woman with glowing skin as serum is applied to her cheek", position: "62% 50%" },
    philosophyHeading: "Your skin deserves more than a routine.",
    philosophyDescription:
      "Every complexion has its own story. Our facial rituals are thoughtfully selected to nourish your skin, support its natural balance and leave you feeling refreshed.",
    philosophyImage: { src: img("sunlit"), alt: "A woman’s bare, natural skin in warm sunlight" },
    storyHeading: "A moment to restore your natural glow.",
    storyDescription:
      "Warm hands, considered textures and time to simply rest. Each step is chosen for how your skin feels today.",
    storyImages: [
      { src: img("gold-mask"), alt: "A golden mask being brushed onto a client’s face" },
      { src: img("facial-massage"), alt: "Hands massaging a client’s forehead" },
      { src: img("candle"), alt: "A candle and facial oil on marble" },
    ],
  },
  {
    id: "beauty-edit",
    slug: "beauty-edit",
    name: "The Beauty Edit",
    number: "02",
    exploreLabel: "Explore all beauty treatments",
    description: "Refined beauty services that enhance what makes you uniquely beautiful.",

    listingImage: { src: img("vanity"), alt: "A woman in a blush robe seated at a marble vanity" },
    detailImage: { src: img("brows"), alt: "Close view of softly shaped brows" },

    heroHeading: "Beauty, in your own expression.",
    heroDescription:
      "Personalised beauty experiences that celebrate your individuality, from effortless makeup to beautifully refined brows and lashes.",
    heroImage: { src: img("satin"), alt: "A woman in blush satin with flowers in her hair", position: "50% 30%" },
    philosophyHeading: "Enhancement that still looks like you.",
    philosophyDescription:
      "We begin with your features, your habits and how you like to feel. Then we refine, softly, so the result is recognisably your own.",
    philosophyImage: { src: img("vanity"), alt: "A woman seated at a vanity with flowers and cosmetics" },
    storyHeading: "Your beauty. Your way.",
    storyDescription: "A defined brow, a lifted lash, a luminous finish. Choose one detail or the whole look.",
    storyImages: [
      { src: "/images/treatment-beauty.jpg", alt: "Portrait of a woman with soft, luminous makeup", caption: "Makeup" },
      { src: img("brow-detail"), alt: "Close view of a softly shaped brow", caption: "Brows" },
      { src: img("eyes-portrait"), alt: "A woman framing her eye with her fingers", caption: "Lashes" },
    ],
  },
  {
    id: "body-escape",
    slug: "body-escape",
    name: "The Body Escape",
    number: "03",
    exploreLabel: "Explore all body treatments",
    description: "An invitation to slow down, unwind and reconnect with yourself.",

    listingImage: { src: "/images/treatment-body.jpg", alt: "A therapist giving a massage in a warm, sunlit room" },
    detailImage: { src: img("towels"), alt: "Folded towels beside a bottle of oil" },

    heroHeading: "Slow down. Breathe. Reconnect.",
    heroDescription:
      "Restorative body rituals designed to release tension, encourage relaxation and bring you back to yourself.",
    heroImage: { src: img("spa"), alt: "A calm stone spa with loungers, a pool and a garden view", position: "50% 60%" },
    philosophyHeading: "Rest is its own kind of care.",
    philosophyDescription:
      "Our body rituals make room for stillness. Warm towels, rich textures and an unhurried pace help you set the day down.",
    philosophyImage: { src: img("towels"), alt: "Folded towels, oil and a candle" },
    storyHeading: "Let the world wait a little longer.",
    storyDescription: "Soft light, warm linen and a rhythm slow enough to notice. This time belongs to you.",
    storyImages: [
      { src: "/images/treatment-body.jpg", alt: "A massage in a sunlit treatment room" },
      { src: img("shoulder"), alt: "A woman resting her hands on her shoulder" },
      { src: img("polish"), alt: "A bowl of body cream beside towels" },
    ],
  },
];

export const CATEGORY_SLUGS = CATEGORIES.map((category) => category.slug);

/** Categories with their treatments attached. */
export const TREATMENT_CATEGORIES = CATEGORIES.map((category) => {
  const treatments = TREATMENT_MENU.filter((item) => item.category === category.id);
  return {
    ...category,
    href: `/treatments/${category.slug}`,
    treatments,
    featuredTreatments: treatments.filter((item) => item.bestseller).slice(0, 3),
  };
});

export const getCategory = (slug) => TREATMENT_CATEGORIES.find((category) => category.slug === slug);

/** One suggestion from each of the other categories. */
export const getRelatedTreatments = (slug) =>
  TREATMENT_CATEGORIES.filter((category) => category.slug !== slug).map((category) => ({
    ...(category.treatments.find((item) => item.featured) ?? category.treatments[0]),
    categoryName: category.name,
    categoryHref: category.href,
  }));
