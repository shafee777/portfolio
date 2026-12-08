"use client";

import { StudioCanvas } from "./studio-canvas";
import { HeroSculpture } from "./hero-sculpture";
import { HeroWebGLFallback } from "./hero-webgl-fallback";

export function HeroCanvasInner() {
  return (
    <StudioCanvas
      camera={{ position: [0, 0, 5.6], fov: 40 }}
      fallback={<HeroWebGLFallback />}
    >
      <HeroSculpture />
    </StudioCanvas>
  );
}
