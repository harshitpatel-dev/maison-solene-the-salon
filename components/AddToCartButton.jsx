"use client";

import { Check, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

/** Adds a treatment once; afterwards it becomes a shortcut to the cart. */
export default function AddToCartButton({ id, name, className = "" }) {
  const { has, add, openCart } = useCart();
  const added = has(id);

  return (
    <button
      type="button"
      onClick={() => (added ? openCart() : add(id))}
      className={`btn add-button ${added ? "btn-solid" : "btn-outline"} ${className}`}
      aria-label={added ? `${name} is in your cart. View cart` : `Add to cart: ${name}`}
    >
      {added ? <Check size={14} aria-hidden="true" /> : <Plus size={14} aria-hidden="true" />}
      {added ? "In your cart" : "Add to cart"}
    </button>
  );
}
