"use client";

import { createContext, useContext } from "react";
import type Lenis from "lenis";

export const LenisContext = createContext<Lenis | null>(null);

/**
 * Returns the active Lenis instance, or null when reduced motion is enabled
 * or during server rendering.
 */
export function useLenis(): Lenis | null {
  return useContext(LenisContext);
}
