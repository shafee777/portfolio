"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { AERIS_HOVER_TRANSITION, AERIS_TRANSITION } from "@/lib/animations/motion";
import type { ProjectScreen } from "@/types";

interface ProjectScreenStageProps {
  screens: readonly ProjectScreen[];
  sizes: string;
  priority?: boolean;
}

/**
 * Interactive multi-screen showcase inside a project card's 16:10 parallax frame.
 * Automatically crossfades through grouped application screenshots when idle and
 * scrubs cleanly across screens with subtle 3D perspective depth on pointer move.
 */
export function ProjectScreenStage({
  screens,
  sizes,
  priority = false,
}: ProjectScreenStageProps) {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  useEffect(() => {
    if (screens.length <= 1 || isHovered || reducedMotion) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % screens.length);
    }, 3400);

    return () => window.clearInterval(intervalId);
  }, [screens.length, isHovered, reducedMotion]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 0.999);
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 0.999);

    if (screens.length > 1) {
      const nextIndex = Math.floor(x * screens.length);
      setActiveIndex(nextIndex);
    }

    if (!reducedMotion) {
      setTilt({
        rotateY: (x - 0.5) * 4,
        rotateX: (0.5 - y) * 3,
      });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleClick = () => {
    if (screens.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % screens.length);
  };

  return (
    <motion.div
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={{ transformPerspective: 1100 }}
      animate={reducedMotion ? undefined : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
      transition={AERIS_HOVER_TRANSITION}
      className="relative h-full w-full will-change-transform"
    >
      {screens.map((screen, idx) => {
        const isActive = idx === activeIndex;
        return (
          <motion.div
            key={screen.src}
            initial={false}
            animate={
              reducedMotion
                ? { opacity: isActive ? 1 : 0 }
                : { opacity: isActive ? 1 : 0, scale: isActive ? 1 : 1.025 }
            }
            transition={AERIS_TRANSITION}
            aria-hidden={!isActive}
            className="absolute inset-0"
          >
            <Image
              src={screen.src}
              alt={screen.alt}
              fill
              sizes={sizes}
              priority={priority && idx === 0}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}
