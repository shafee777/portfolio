"use client";

import { useRef, type ReactNode } from "react";
import {
  ensureGsapRegistered,
  gsap,
  NO_PREFERENCE_MOTION_QUERY,
  useGSAP,
} from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  speed?: number;
}

/**
 * Applies smooth GSAP ScrollTrigger vertical parallax to visual containers,
 * gracefully bypassed when reduced motion is preferred.
 */
export function ParallaxFrame({ children, className, speed = 28 }: ParallaxFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;

      const mm = gsap.matchMedia();
      mm.add(NO_PREFERENCE_MOTION_QUERY, () => {
        gsap.fromTo(
          inner,
          { y: -speed },
          {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: outerRef, dependencies: [speed] }
  );

  return (
    <div ref={outerRef} className={cn("relative overflow-hidden", className)}>
      <div ref={innerRef} className="relative h-full w-full scale-[1.06] will-change-transform">
        {children}
      </div>
    </div>
  );
}
