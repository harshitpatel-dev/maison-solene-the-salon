import Statement from "@/components/Statement";
import RitualMoments from "@/components/treatments/RitualMoments";
import TreatmentCategorySection from "@/components/treatments/TreatmentCategorySection";
import TreatmentCTA from "@/components/treatments/TreatmentCTA";
import TreatmentsHero from "@/components/treatments/TreatmentsHero";
import TreatmentsIntro from "@/components/treatments/TreatmentsIntro";
import { TREATMENT_CATEGORIES } from "@/data/treatmentCategories";

export const metadata = {
  title: "Treatments — MAISON SOLÈNE",
  description:
    "Facials, makeup, brows, lashes, massage and body rituals at MAISON SOLÈNE.",
};

const STATEMENT_IMAGE = {
  src: "/images/treatments/spa.jpg",
  alt: "A calm stone spa with loungers, a pool and a garden view",
  className: "object-[40%_60%] brightness-75",
};

export default function TreatmentsPage() {
  return (
    <div className="page-enter">
      <TreatmentsHero />
      <TreatmentsIntro categories={TREATMENT_CATEGORIES} />
      <div id="categories">
        {TREATMENT_CATEGORIES.map((category) => (
          <TreatmentCategorySection key={category.id} category={category} />
        ))}
      </div>
      <RitualMoments />
      <Statement
        label="Time for yourself"
        lines={["The most beautiful thing", "you can give yourself", "is time."]}
        signature="Maison Solène"
        image={STATEMENT_IMAGE}
      />
      <TreatmentCTA
        heading="Your next favourite ritual is waiting."
        copy="Take a moment for yourself. Discover the treatments that make you feel beautifully you."
        action={{ href: "#categories", label: "Explore the treatments" }}
      />
    </div>
  );
}
