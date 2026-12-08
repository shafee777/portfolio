"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

let isRegistered = false;

/**
 * Registers GSAP plugins once on the client to prevent duplicate registration
 * across Fast Refresh and client transitions.
 */
export function ensureGsapRegistered(): void {
  if (typeof window === "undefined" || isRegistered) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger, useGSAP);
  isRegistered = true;
}

export const GSAP_EASE = {
  editorial: "power3.out",
  architectural: "expo.out",
  linear: "none",
} as const;

export const GSAP_DURATION = {
  fast: 0.45,
  base: 0.8,
  slow: 1.15,
} as const;

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
export const NO_PREFERENCE_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export { gsap, ScrollTrigger, useGSAP };
