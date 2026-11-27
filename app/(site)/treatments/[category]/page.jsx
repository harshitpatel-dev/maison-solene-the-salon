import { notFound } from "next/navigation";
import CategoryPhilosophy from "@/components/treatments/CategoryPhilosophy";
import RelatedTreatments from "@/components/treatments/RelatedTreatments";
import TreatmentCTA from "@/components/treatments/TreatmentCTA";
import TreatmentHero from "@/components/treatments/TreatmentHero";
import TreatmentList from "@/components/treatments/TreatmentList";
import TreatmentStory from "@/components/treatments/TreatmentStory";
import TreatmentTimeline from "@/components/treatments/TreatmentTimeline";
import { CATEGORY_SLUGS, getCategory, getRelatedTreatments } from "@/data/treatmentCategories";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({ params }) {
  const category = getCategory((await params).category);
  if (!category) return {};
  return {
    title: `${category.name} — MAISON SOLÈNE`,
    description: category.heroDescription,
  };
}

export default async function TreatmentCategoryPage({ params }) {
  const category = getCategory((await params).category);
  if (!category) notFound();

  return (
    <div className="page-enter">
      <TreatmentHero category={category} />
      <CategoryPhilosophy category={category} />
      <TreatmentList category={category} />
      <TreatmentStory category={category} />
      <TreatmentTimeline tone={category.slug === "body-escape" ? "bg-cream" : "bg-ivory"} />
      <RelatedTreatments treatments={getRelatedTreatments(category.slug)} />
      <TreatmentCTA
        heading="Your moment of care begins here."
        copy="Choose the treatment that feels right for you."
        action={{ href: "#menu", label: "Add your favourite to your cart" }}
        secondary={{ href: "/treatments", label: "View all treatments" }}
      />
    </div>
  );
}
