import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
import Treatments from "@/components/Treatments";
import RitualStory from "@/components/RitualStory";
import Statement from "@/components/Statement";
import Experience from "@/components/Experience";
import FinalCta from "@/components/FinalCta";

export default function HomePage() {
  return (
    <div className="page-enter">
      <Hero />
      <Philosophy />
      <Treatments />
      <RitualStory />
      <Statement />
      <Experience />
      <FinalCta />
    </div>
  );
}
