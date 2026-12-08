"use client";

import { useRef, type ReactNode } from "react";
import {
  ensureGsapRegistered,
  GSAP_DURATION,
  GSAP_EASE,
  gsap,
  NO_PREFERENCE_MOTION_QUERY,
  useGSAP,
} from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

/**
 * Editorial GSAP reveal container. Uses gsap.matchMedia so reduced-motion
 * preferences bypass motion without layout shifts or hydration mismatches.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 24,
  immediate = false,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const element = containerRef.current;
      if (!element) return;

      const mm = gsap.matchMedia();

      mm.add(NO_PREFERENCE_MOTION_QUERY, () => {
        const tweenVars: gsap.TweenVars = {
          y: yOffset,
          opacity: 0,
          duration: GSAP_DURATION.base,
          delay,
          ease: GSAP_EASE.editorial,
          clearProps: "transform,opacity",
        };

        if (!immediate) {
          tweenVars.scrollTrigger = {
            trigger: element,
            start: "top 88%",
            once: true,
          };
        }

        gsap.from(element, tweenVars);
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [delay, yOffset, immediate] }
  );

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
