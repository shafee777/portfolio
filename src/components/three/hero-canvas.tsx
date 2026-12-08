"use client";

import dynamic from "next/dynamic";
import { HeroWebGLFallback } from "./hero-webgl-fallback";

/**
 * Code-split, lazy-loaded interactive hero 3D canvas with SVG fallback.
 */
export const HeroCanvas = dynamic(
  () => import("./hero-canvas-inner").then((mod) => mod.HeroCanvasInner),
  {
    ssr: false,
    loading: () => <HeroWebGLFallback />,
  }
);
