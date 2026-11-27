"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export default function CartToast() {
  const { notice, openCart, dismissNotice, isOpen } = useCart();
  const [held, setHeld] = useState(false);
  const visible = Boolean(notice) && !isOpen;

  useEffect(() => {
    if (!notice || held) return;
    const timer = setTimeout(dismissNotice, 5000);
    return () => clearTimeout(timer);
  }, [notice, held, dismissNotice]);

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-4 z-60 flex justify-center">
      <p role="status" className="sr-only">
        {notice?.message}
      </p>
      <div
        className={`flex items-center gap-5 bg-ink py-2 pr-3 pl-5 text-sm text-ivory shadow-lg transition-[opacity,transform,visibility] duration-500 ${
          visible ? "pointer-events-auto visible opacity-100" : "invisible translate-y-4 opacity-0"
        }`}
        onPointerEnter={() => setHeld(true)}
        onPointerLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <p aria-hidden="true">{notice?.message}</p>
        <button
          type="button"
          onClick={() => {
            setHeld(false);
            openCart();
          }}
          className="min-h-11 cursor-pointer px-2 text-[0.6875rem] font-medium tracking-[2px] whitespace-nowrap uppercase underline underline-offset-4"
        >
          View cart
        </button>
      </div>
    </div>
  );
}
