"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import BookingButton from "@/components/BookingButton";
import QuantityStepper from "@/components/QuantityStepper";
import SmartLink from "@/components/SmartLink";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { useCart } from "@/context/CartContext";
import { formatDuration, formatPrice } from "@/lib/format";

export default function CartDrawer() {
  const { items, total, count, isOpen, closeCart, remove, setQuantity } = useCart();
  const lenis = useSmoothScroll();
  const onBookingPage = usePathname() === "/booking";
  const ref = useRef(null);
  const headingRef = useRef(null);

  // A native modal dialog provides the focus trap, Escape key and inert background.
  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen) return;
    dialog.showModal();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
  }, [isOpen, lenis]);

  // The pressed control disappears with its row, so focus moves to the heading.
  const removeItem = (id) => {
    remove(id);
    headingRef.current?.focus();
  };

  // Release the page before Lenis or the router handles the link.
  const leave = () => {
    document.documentElement.style.overflow = "";
    lenis?.start();
    closeCart();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="cart-title"
      data-lenis-prevent
      className="cart-drawer"
      onCancel={(event) => {
        event.preventDefault();
        closeCart();
      }}
      onClose={closeCart}
      onClick={(event) => event.target === event.currentTarget && closeCart()}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-brandy/20 px-6 py-5 sm:px-8">
          <h2 id="cart-title" ref={headingRef} tabIndex={-1} className="text-3xl">
            Your selection
            <span className="ml-2 align-middle font-sans text-sm text-ink">({count})</span>
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="-mr-3 grid size-11 cursor-pointer place-items-center text-brandy"
            aria-label="Close cart"
          >
            <X strokeWidth={1.25} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex grow flex-col items-start justify-center px-6 sm:px-8">
            <p className="font-serif text-4xl leading-tight text-brandy">Your cart is quiet for now.</p>
            <p className="mt-4">Explore the treatments and add the ones that feel right for you.</p>
            <SmartLink href="/treatments" onClick={leave} className="btn btn-solid mt-8">
              Explore the treatments
            </SmartLink>
          </div>
        ) : (
          <>
            <ul className="grow overflow-y-auto overscroll-contain px-6 sm:px-8">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 border-b border-brandy/15 py-6">
                  <div className="relative h-24 w-20 flex-none overflow-hidden">
                    <Image src={item.image} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="min-w-0 grow">
                    <p className="eyebrow text-brandy">{item.category}</p>
                    <h3 className="mt-1 text-2xl leading-tight">{item.name}</h3>
                    <p className="mt-1 text-sm">
                      {[formatDuration(item.duration), formatPrice(item.price)]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3">
                      <QuantityStepper
                        name={item.name}
                        quantity={item.quantity}
                        onChange={(quantity) => setQuantity(item.id, quantity)}
                      />
                      <button
                        type="button"
                        className="min-h-11 cursor-pointer text-sm text-brandy underline underline-offset-4"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-brandy/20 bg-cream px-6 py-6 sm:px-8">
              <p className="flex items-baseline justify-between gap-4">
                <span className="eyebrow">Estimated total</span>
                <span className="text-xl font-medium">{formatPrice(total)}</span>
              </p>
              <p className="mt-2 mb-5 text-sm">
                Saved on this device only. Nothing is booked or charged yet.
              </p>
              {onBookingPage ? (
                // Already booking: just return to the step in progress.
                <button type="button" onClick={closeCart} className="btn btn-solid w-full">
                  Back to your booking
                </button>
              ) : (
                <BookingButton text="Continue to booking" className="w-full" onClick={leave} />
              )}
              <SmartLink href="/treatments" onClick={leave} className="text-link">
                Keep exploring
              </SmartLink>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
