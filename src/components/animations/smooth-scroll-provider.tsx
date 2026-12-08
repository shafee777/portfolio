"use client";

import { useEffect, useState, type ReactNode } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { LenisContext } from "@/hooks/use-lenis";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/animations/gsap";

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Synchronizes Lenis smooth scrolling with GSAP ScrollTrigger and wraps
 * the application in Motion's user reduced-motion policy.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const reducedMotion = useReducedMotion();
  const [lenisInstance, setLenisInstance] = useState<Lenis | null>(null);

  useEffect(() => {
    ensureGsapRegistered();

    if (reducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const handleTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", handleScroll);
    gsap.ticker.add(handleTick);
    gsap.ticker.lagSmoothing(0);

    const frameId = window.requestAnimationFrame(() => {
      setLenisInstance(lenis);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      gsap.ticker.remove(handleTick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [reducedMotion]);

  return (
    <LenisContext.Provider value={lenisInstance}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  );
}
