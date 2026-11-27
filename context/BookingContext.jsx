"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { useCart } from "@/context/CartContext";
import { EMPTY_DETAILS } from "@/lib/booking";

// The treatments chosen live in the cart. This holds the rest of the request, in
// memory, so personal details are never written to the device. Sending lives here
// too, so it completes (and can't be repeated) if the visitor changes page.

export const BOOKING_ENDPOINT = process.env.NEXT_PUBLIC_BOOKING_ENDPOINT;

const BookingContext = createContext(null);
export const useBooking = () => useContext(BookingContext);

export function BookingProvider({ children }) {
  const { items, total, clear } = useCart();
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const [status, setStatus] = useState("idle"); // idle | sending | error | unconnected
  const [receipt, setReceipt] = useState(null); // set once a request has been accepted
  const sending = useRef(false);

  const submit = useCallback(async () => {
    if (sending.current) return;
    if (!BOOKING_ENDPOINT) return setStatus("unconnected");

    sending.current = true;
    setStatus("sending");
    const trimmed = Object.fromEntries(
      Object.entries(details).map(([key, value]) => [key, value.trim()]),
    );
    try {
      const response = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(15000),
        body: JSON.stringify({
          treatments: items.map(({ id, name, quantity, price, duration }) => ({
            id,
            name,
            quantity,
            price,
            duration,
          })),
          estimatedTotal: total,
          currency: "INR",
          date,
          time,
          details: trimmed,
        }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setReceipt({ date, time, name: trimmed.name });
      setDate(null);
      setTime(null);
      setDetails(EMPTY_DETAILS);
      setStatus("idle");
      clear();
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }, [items, total, date, time, details, clear]);

  /** Drops an old result message, without interrupting a request in progress. */
  const resetStatus = useCallback(() => {
    if (!sending.current) setStatus("idle");
  }, []);
  const dismissReceipt = useCallback(() => setReceipt(null), []);

  const value = useMemo(
    () => ({
      date,
      setDate,
      time,
      setTime,
      details,
      setDetails,
      status,
      receipt,
      submit,
      resetStatus,
      dismissReceipt,
    }),
    [date, time, details, status, receipt, submit, resetStatus, dismissReceipt],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
