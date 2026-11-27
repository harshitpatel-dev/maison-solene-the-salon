"use client";

import { createContext, useContext } from "react";
import useLenis from "@/hooks/useLenis";

const LenisContext = createContext(null);

export const useSmoothScroll = () => useContext(LenisContext);

export default function SmoothScroll({ children }) {
  const lenis = useLenis();
  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
