import type { Transition, Variants } from "motion/react";

export const AERIS_EASE = [0.22, 1, 0.36, 1] as const;

export const AERIS_TRANSITION: Transition = {
  duration: 0.65,
  ease: AERIS_EASE,
};

export const AERIS_HOVER_TRANSITION: Transition = {
  duration: 0.28,
  ease: AERIS_EASE,
};

export const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: AERIS_TRANSITION,
  },
};

export const staggerContainerVariant: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};
