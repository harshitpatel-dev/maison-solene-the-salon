import { Suspense } from "react";
import BookingHero from "@/components/booking/BookingHero";
import BookingWizard from "@/components/booking/BookingWizard";

export const metadata = {
  title: "Book an appointment — MAISON SOLÈNE",
  description: "Choose your treatments and request a time at MAISON SOLÈNE.",
};

export default function BookingPage() {
  return (
    <div className="page-enter">
      <BookingHero />
      {/* The wizard reads the step from the URL, so it renders in the browser. */}
      <Suspense fallback={<div className="min-h-svh bg-ivory" />}>
        <BookingWizard />
      </Suspense>
    </div>
  );
}
