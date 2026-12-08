<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AERIS — Project Architecture & Engineering Instructions

## Project Overview
**AERIS — Ideas Without Boundaries.**
AERIS is a digital creative and technology studio website inspired by editorial minimalism and high-craft interactive engineering. Every interface decision prioritizes typographic hierarchy, intentional spatial composition, and disciplined performance.

## Technology Stack
- **Core**: Next.js (App Router, `src/` directory), React 19, TypeScript (`strict`, `noUncheckedIndexedAccess`), Tailwind CSS v4
- **Scroll & Story Choreography**: GSAP, ScrollTrigger, `@gsap/react` (`useGSAP`), Lenis
- **UI Interaction & Transitions**: Motion (`motion/react`)
- **3D & WebGL**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Utilities & Icons**: `lucide-react`, `clsx`, `tailwind-merge`

## Folder Architecture
```text
src/
  app/                  # App Router routes, layout, global CSS
  components/
    animations/         # SmoothScrollProvider, ScrollReveal, GSAP/Motion primitives
    layout/             # Page framing, footer, structural wrappers
    navigation/         # Header, mobile drawer, section links
    sections/           # Editorial homepage & route sections
    three/              # Lazy-loaded React Three Fiber canvases & 3D scenes
    ui/                 # Accessible primitives (skip link, hairlines, buttons)
  hooks/                # SSR-safe client hooks (useReducedMotion, useLenis)
  lib/
    animations/         # GSAP registration & Motion preset definitions
    utils/              # Pure helpers (cn, formatting)
  styles/               # CSS custom properties & reduced-motion tokens
  types/                # Shared domain TypeScript interfaces
public/
  fonts/                # Self-hosted typography assets (if added)
  images/               # Static image assets
  models/               # GLTF/GLB 3D models
  videos/               # Optimized media loops
```

## Coding Conventions & Component Standards
- Use **Server Components by default**. Add `"use client"` only in leaf or provider components that require browser APIs, React state, event handlers, or animation hooks.
- Never duplicate class-merging or animation setup logic; use `cn` from `@/lib/utils/cn` and helpers in `@/lib/animations/`.
- Keep components single-purpose, cleanly typed via `@/types`, and free of fabricated client claims, fake metrics, or dummy secrets.
- Always preserve existing comments and Next.js generated rules blocks.

## Animation Guidelines
- **GSAP + ScrollTrigger**: Always import `gsap`, `ScrollTrigger`, `useGSAP`, and `ensureGsapRegistered` from `@/lib/animations/gsap`. Scope animations with `useGSAP({ scope })` and wrap motion in `gsap.matchMedia()` against `(prefers-reduced-motion: reduce)` to prevent memory leaks and hydration mismatches.
- **Motion**: Use `motion/react` for component transitions, hover states, and micro-interactions. All motion runs inside `<MotionConfig reducedMotion="user">` configured in `SmoothScrollProvider`.
- **Lenis**: Smooth scrolling is managed once at the root in `SmoothScrollProvider` and synchronized with `gsap.ticker` and `ScrollTrigger.update`. Do not initialize secondary scroll listeners or conflicting `scroll-behavior: smooth` rules.
- **Three.js**: Mount 3D scenes exclusively through `LazyStudioCanvas` (`@/components/three`) with `next/dynamic(..., { ssr: false })` and `Suspense`. Never introduce decorative 3D scenes without clear visual value.

## Performance Standards
- Keep Three.js and heavy interactive modules out of initial SSR bundles.
- Use `next/image` with explicit dimensions or aspect ratios, and `next/font` for web fonts.
- Animate GPU-composited properties (`transform`, `opacity`, `clip-path`) rather than layout properties (`width`, `height`, `top`, `left`).

## Accessibility & Responsive Design
- Maintain semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`), a visible focus ring, keyboard-navigable menus (Escape to close, `aria-expanded`, `aria-controls`), and a skip-to-content link.
- Respect `prefers-reduced-motion: reduce` across CSS, GSAP, Motion, Lenis, and R3F `frameloop`.
- Design fluidly from `375px` mobile viewports up to wide desktop displays using editorial grid proportions and generous whitespace.

## Testing & Verification Expectations
Before reporting completion on any task, run and confirm passing results for:
- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Mandatory Design & Engineering Rules
1. Never generate generic template-looking websites.
2. Prioritize sophisticated visual hierarchy and typography.
3. Avoid excessive rounded cards, gradients, and unnecessary shadows.
4. Avoid repetitive AI-generated layouts.
5. Use GSAP for sophisticated scroll storytelling.
6. Use Motion for UI interactions.
7. Use Three.js only when it adds meaningful visual value.
8. Build reusable and accessible components.
9. Maintain responsive layouts.
10. Optimize image loading, animations, and rendering.
11. Never break existing functionality.
12. Verify implementations rather than claiming success without testing.
