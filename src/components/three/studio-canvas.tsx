"use client";

import {
  Component,
  Suspense,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { Canvas, type CanvasProps } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils/cn";

interface WebGLBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface WebGLBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<WebGLBoundaryProps, WebGLBoundaryState> {
  override state: WebGLBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(): void {
    // Graceful fallback handles environments without WebGL context support.
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function subscribeNoop(): () => void {
  return () => {};
}

function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

function getServerWebGLSupport(): boolean {
  return false;
}

export interface StudioCanvasProps extends Omit<CanvasProps, "children"> {
  children: ReactNode;
  className?: string;
  fallback?: ReactNode;
}

/**
 * Reusable React Three Fiber canvas configured for crisp HiDPI rendering,
 * automatic WebGL availability fallback, and reduced-motion awareness.
 */
export function StudioCanvas({
  children,
  className,
  fallback = null,
  frameloop = "always",
  dpr = [1, 1.75],
  camera = { position: [0, 0, 5.2], fov: 42 },
  gl = { antialias: true, alpha: true, powerPreference: "high-performance" },
  ...props
}: StudioCanvasProps) {
  const reducedMotion = useReducedMotion();
  const webglSupported = useSyncExternalStore(
    subscribeNoop,
    checkWebGLSupport,
    getServerWebGLSupport
  );

  if (!webglSupported) {
    return (
      <div className={cn("relative h-full w-full", className)} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  return (
    <div className={cn("relative h-full w-full", className)} aria-hidden="true">
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={dpr}
            camera={camera}
            gl={gl}
            frameloop={reducedMotion ? "demand" : frameloop}
            {...props}
          >
            {children}
            <Preload all />
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  );
}
