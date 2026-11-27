"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TREATMENT_MENU } from "@/data/treatments";
import { TREATMENT_CATEGORIES } from "@/data/treatmentCategories";

const STORAGE_KEY = "maison-solene:cart";
export const MAX_QUANTITY = 10;

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// Only ids and quantities are stored. Everything else is read from the menu, so a
// price change applies to saved carts and removed treatments drop out.
function toItem(id, quantity) {
  const treatment = TREATMENT_MENU.find((entry) => entry.id === id);
  if (!treatment) return null;
  const category = TREATMENT_CATEGORIES.find((entry) => entry.id === treatment.category);
  return {
    id,
    name: treatment.name,
    category: category?.name ?? "",
    duration: treatment.duration,
    price: treatment.price,
    image: treatment.image,
    quantity: Math.min(Math.max(Math.trunc(quantity) || 1, 1), MAX_QUANTITY),
  };
}

function read(raw) {
  try {
    const saved = JSON.parse(raw ?? "[]");
    return saved.map((entry) => toItem(entry.id, entry.quantity)).filter(Boolean);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setOpen] = useState(false);
  const [notice, setNotice] = useState(null);

  // Load after mount so server and browser render the same first frame.
  useEffect(() => {
    const load = (raw) => setItems(read(raw));
    try {
      load(localStorage.getItem(STORAGE_KEY));
    } catch {
      // Storage can be blocked; the cart then lasts for this visit only.
    }
    setReady(true);

    const onStorage = (event) => event.key === STORAGE_KEY && load(event.newValue);
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const data = JSON.stringify(items.map(({ id, quantity }) => ({ id, quantity })));
    try {
      if (localStorage.getItem(STORAGE_KEY) !== data) localStorage.setItem(STORAGE_KEY, data);
    } catch {
      // See above.
    }
  }, [items, ready]);

  // `silent` skips the confirmation message, for places that already show the selection.
  const add = useCallback((id, { silent = false } = {}) => {
    const item = toItem(id, 1);
    if (!item) return;
    // Adding twice never duplicates; quantity is changed from the cart itself.
    setItems((current) => (current.some((entry) => entry.id === id) ? current : [...current, item]));
    if (!silent) setNotice({ message: `${item.name} added to your cart.`, key: Date.now() });
  }, []);

  const remove = useCallback((id) => {
    setItems((current) => current.filter((entry) => entry.id !== id));
  }, []);

  const setQuantity = useCallback((id, quantity) => {
    setItems((current) =>
      current.map((entry) => (entry.id === id ? toItem(id, quantity) : entry)),
    );
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    setNotice(null);
  }, []);

  const openCart = useCallback(() => {
    setNotice(null);
    setOpen(true);
  }, []);
  const closeCart = useCallback(() => setOpen(false), []);
  const dismissNotice = useCallback(() => setNotice(null), []);

  const value = useMemo(
    () => ({
      ready, // false until the saved cart has been read
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      total: items.reduce((sum, item) => sum + item.quantity * item.price, 0),
      has: (id) => items.some((item) => item.id === id),
      add,
      remove,
      setQuantity,
      clear,
      isOpen,
      openCart,
      closeCart,
      notice,
      dismissNotice,
    }),
    [ready, items, isOpen, notice, add, remove, setQuantity, clear, openCart, closeCart, dismissNotice],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
