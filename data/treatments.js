// The treatment menu. Prices (INR), durations, descriptions and the bestseller /
// featured flags are illustrative placeholders: edit them here and every page,
// including the cart, follows.
//
// duration   minutes, or null when not set
// bestseller shown in the category's selection on /treatments
// featured   suggested to visitors on other category pages

const img = (name) => `/images/treatments/${name}.jpg`;

const treatment = (category, slug, data) => ({
  id: `${category}/${slug}`,
  slug,
  category,
  duration: null,
  featured: false,
  bestseller: false,
  ...data,
});

export const TREATMENT_MENU = [
  // ---------- The Skin Ritual ----------
  treatment("skin-ritual", "signature-facial", {
    name: "Signature Facial",
    shortDescription: "A deeply nourishing facial designed to restore your skin’s natural balance.",
    duration: 60,
    price: 2500,
    image: img("facial-room"),
    alt: "A therapist giving a facial in a candlelit treatment room",
    bestseller: true,
    featured: true,
  }),
  treatment("skin-ritual", "deep-hydration-facial", {
    name: "Deep Hydration Facial",
    shortDescription: "Layers of replenishing care for skin that feels soft, supple and comforted.",
    duration: 75,
    price: 2800,
    image: img("serum"),
    alt: "Serum being dropped onto a client’s cheek",
    bestseller: true,
  }),
  treatment("skin-ritual", "radiance-glow-facial", {
    name: "Radiance & Glow Facial",
    shortDescription: "A brightening ritual that leaves the complexion looking fresh and luminous.",
    duration: 50,
    price: 2200,
    image: img("gold-mask"),
    alt: "A golden mask being brushed onto a client’s face by candlelight",
    bestseller: true,
  }),
  treatment("skin-ritual", "skin-renewal-treatment", {
    name: "Skin Renewal Treatment",
    shortDescription: "Considered exfoliation and care to smooth and refine the look of your skin.",
    duration: 75,
    price: 3200,
    image: img("cream-facial"),
    alt: "Cream being applied to a client resting on a towel",
  }),
  treatment("skin-ritual", "relaxing-facial-massage", {
    name: "Relaxing Facial Massage",
    shortDescription: "Slow, gentle massage to ease tension across the face, jaw and temples.",
    duration: 30,
    price: 1500,
    image: img("facial-massage"),
    alt: "Hands massaging a client’s forehead and temples",
  }),

  // ---------- The Beauty Edit ----------
  treatment("beauty-edit", "signature-makeup", {
    name: "Signature Makeup",
    shortDescription: "A complete, tailored look created around your features and your occasion.",
    price: 3500,
    image: img("satin"),
    alt: "A woman in blush satin with flowers in her hair and polished makeup",
    bestseller: true,
    featured: true,
  }),
  treatment("beauty-edit", "soft-glam-makeup", {
    name: "Soft Glam Makeup",
    shortDescription: "Luminous skin, softly defined eyes and an effortless finish.",
    price: 2800,
    image: img("sunlit"),
    alt: "Close portrait of a woman with natural makeup in warm sunlight",
    bestseller: true,
  }),
  treatment("beauty-edit", "brow-sculpting", {
    name: "Brow Sculpting",
    shortDescription: "Careful shaping that follows your natural arch and frames the face.",
    price: 900,
    image: img("brow-detail"),
    alt: "Close view of softly shaped brows",
  }),
  treatment("beauty-edit", "lash-lift", {
    name: "Lash Lift",
    shortDescription: "A gentle lift that gives your own lashes an open, curled look.",
    price: 1800,
    image: img("lashes"),
    alt: "Close view of an eye with lifted lashes",
    bestseller: true,
  }),
  treatment("beauty-edit", "brow-lash-styling", {
    name: "Brow & Lash Styling",
    shortDescription: "A coordinated finish for brows and lashes, defined yet natural.",
    price: 1500,
    image: img("eyes-portrait"),
    alt: "A woman framing her eye with her fingers",
  }),

  // ---------- The Body Escape ----------
  treatment("body-escape", "relaxing-full-body-massage", {
    name: "Relaxing Full Body Massage",
    shortDescription: "Long, unhurried strokes to quiet the mind and soften the whole body.",
    duration: 60,
    price: 3000,
    image: "/images/treatment-body.jpg",
    alt: "A therapist giving a massage in a warm, sunlit room",
    bestseller: true,
    featured: true,
  }),
  treatment("body-escape", "aromatherapy-massage", {
    name: "Aromatherapy Massage",
    shortDescription: "A calming massage with aromatic oils chosen to suit your mood.",
    duration: 75,
    price: 3500,
    image: img("candle"),
    alt: "A lit candle, facial oil and eucalyptus leaves on marble",
    bestseller: true,
  }),
  treatment("body-escape", "body-polish", {
    name: "Body Polish",
    shortDescription: "A smoothing scrub that leaves the skin feeling silky and renewed.",
    duration: 60,
    price: 2500,
    image: img("polish"),
    alt: "A wooden bowl of cream with a brush beside folded towels",
    bestseller: true,
  }),
  treatment("body-escape", "nourishing-body-ritual", {
    name: "Nourishing Body Ritual",
    shortDescription: "Exfoliation, a rich wrap and massage in one generous, restful ritual.",
    duration: 90,
    price: 3800,
    image: img("spa"),
    alt: "A stone spa lounge with a pool and a garden view",
  }),
  treatment("body-escape", "back-shoulder-massage", {
    name: "Back & Shoulder Massage",
    shortDescription: "Focused attention where the day tends to settle.",
    duration: 30,
    price: 1500,
    image: img("shoulder"),
    alt: "A woman resting her hands on her bare shoulder",
  }),
];
