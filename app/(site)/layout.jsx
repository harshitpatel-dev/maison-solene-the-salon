import CartDrawer from "@/components/CartDrawer";
import CartToast from "@/components/CartToast";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import RouteEffects from "@/components/RouteEffects";
import { BookingProvider } from "@/context/BookingContext";
import { CartProvider } from "@/context/CartContext";

export default function SiteLayout({ children }) {
  return (
    <CartProvider>
      {/* Keep first: see the note in RouteEffects. */}
      <RouteEffects />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        {/* Here so a booking in progress survives visits to other pages. */}
        <BookingProvider>{children}</BookingProvider>
      </main>
      <Footer />
      <CartDrawer />
      <CartToast />
    </CartProvider>
  );
}
