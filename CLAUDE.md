# CLAUDE.md

This file provides guidance to Claude Code when working in the **AERIS Studio** repository. Follow these conventions alongside `AGENTS.md`.

## Project Overview
**AERIS — Ideas Without Boundaries.**
A digital creative and technology studio website built on Next.js App Router, TypeScript, Tailwind CSS v4, GSAP, Motion, Lenis, and React Three Fiber.

## Commands
- `npm run dev` — Start the Next.js development server
- `npm run typecheck` — Run strict TypeScript checking (`tsc --noEmit`)
- `npm run lint` — Run ESLint (`eslint-config-next`)
- `npm run build` — Build production bundle and verify route generation
- `npm run start` — Serve the production build locally

## Architecture Summary
- `src/app/` — App Router layout, page entry points, and `globals.css`
- `src/components/animations/` — `SmoothScrollProvider` (Lenis + GSAP ticker + MotionConfig) and `ScrollReveal`
- `src/components/navigation/` — Responsive `SiteHeader` with accessible mobile navigation
- `src/components/sections/` — Modular editorial page sections (`HeroSection`, `AboutSection`, `ServicesSection`, `SelectedWorkSection`, `ContactSection`)
- `src/components/layout/` — Structural chrome (`SiteFooter`)
- `src/components/three/` — Lazy-loaded R3F `StudioCanvas` and `LazyStudioCanvas`
- `src/components/ui/` — Accessible primitives (`SkipLink`, `EditorialRule`)
- `src/hooks/` — `useReducedMotion`, `useLenis`
- `src/lib/animations/` — Shared GSAP registration and Motion variants
- `src/lib/utils/` — `cn` utility (`clsx` + `tailwind-merge`)
- `src/styles/tokens.css` — Color tokens and reduced-motion rules
- `src/types/` — Shared TypeScript interfaces

## Non-Negotiable Rules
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
12. Verify implementations (`typecheck`, `lint`, `build`) rather than claiming success without testing.

## Technical Guardrails
- Keep components as **Server Components** by default; mark interactive leaves `"use client"`.
- Always read `node_modules/next/dist/docs/` before relying on unfamiliar Next.js 16 APIs (`cacheComponents`, `partialPrefetching`, typed `LayoutProps`).
- Do not fabricate client work, testimonials, awards, or API credentials.
- Preserve the `<!-- BEGIN:nextjs-agent-rules -->` block in `AGENTS.md`.
