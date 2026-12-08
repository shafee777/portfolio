"use client";

import dynamic from "next/dynamic";
import type { StudioCanvasProps } from "./studio-canvas";

/**
 * Lazy-loaded StudioCanvas wrapper that keeps Three.js out of the initial SSR
 * and first-paint bundle until a 3D scene is intentionally mounted.
 */
export const LazyStudioCanvas = dynamic<StudioCanvasProps>(
  () => import("./studio-canvas").then((mod) => mod.StudioCanvas),
  {
    ssr: false,
    loading: () => null,
  }
);

export { HeroCanvas } from "./hero-canvas";
