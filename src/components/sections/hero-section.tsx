"use client";

import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { HeroCanvas } from "@/components/three";
import { useLenis } from "@/hooks/use-lenis";
import { AERIS_HOVER_TRANSITION } from "@/lib/animations/motion";

/**
 * Hero Section pairing bold developer positioning, atmospheric midnight-navy/electric-blue
 * lighting, an interactive R3F 3D sculpture, and a clear scroll indicator.
 */
export function HeroSection() {
  const lenis = useLenis();

  const handleScrollTo = (event: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    if (!lenis) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -72 });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-hairline bg-background"
    >
      {/* Subtle architectural background grid & atmospheric color fields */}
      <div className="aeris-grid-bg pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[540px] w-[540px] rounded-full opacity-35 blur-[130px]"
        style={{ background: "radial-gradient(circle, #526BFF 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-15%] left-[-8%] h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: "radial-gradient(circle, #9475FF 0%, transparent 72%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-[96svh] max-w-[1440px] flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pt-36 md:pb-14">
        {/* Top editorial telemetry strip */}
        <ScrollReveal immediate yOffset={12}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="inline-flex items-center gap-2.5 text-lavender">
              <span className="h-1.5 w-1.5 bg-electric" aria-hidden="true" />
              <span>Available for Freelance Projects</span>
            </span>
            <span className="text-muted">Full-Stack Developer · AI Engineer · Product Builder</span>
          </div>
        </ScrollReveal>

        {/* Main Hero Composition */}
        <div className="my-auto grid grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-12">
          <div className="min-w-0 space-y-7 lg:col-span-7">
            <ScrollReveal immediate delay={0.05} yOffset={18}>
              <div className="space-y-4">
                <p
                  aria-hidden="true"
                  className="font-display text-[clamp(2.5rem,7.2vw,6.25rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-lavender/20 select-none"
                >
                  SHAFEE
                </p>
                <h1
                  id="hero-heading"
                  className="font-display text-[clamp(2.2rem,5.8vw,5.4rem)] font-bold leading-[0.96] tracking-[-0.035em] text-foreground"
                >
                  I build digital products that solve{" "}
                  <span className="text-lavender underline decoration-electric/75 decoration-2 underline-offset-8">
                    real problems.
                  </span>
                </h1>
              </div>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.12} yOffset={16}>
              <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Turning complex ideas into practical web applications, business systems, and
                intelligent software.
              </p>
            </ScrollReveal>

            <ScrollReveal immediate delay={0.18} yOffset={14}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  href="#work"
                  onClick={(e) => handleScrollTo(e, "#work")}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={AERIS_HOVER_TRANSITION}
                  className="inline-flex items-center gap-2.5 bg-electric px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-violet focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                <motion.a
                  href="#contact"
                  onClick={(e) => handleScrollTo(e, "#contact")}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={AERIS_HOVER_TRANSITION}
                  className="inline-flex items-center gap-2.5 border border-hairline-strong bg-surface/65 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-lavender hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowDownRight className="h-4 w-4 text-lavender" aria-hidden="true" />
                </motion.a>
              </div>
            </ScrollReveal>
          </div>

          {/* Interactive Three.js Abstract Sculpture Stage */}
          <div className="relative h-[340px] w-full sm:h-[420px] lg:col-span-5 lg:h-[520px]">
            <div
              className="pointer-events-none absolute inset-6 border border-hairline bg-surface/25"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-12 rounded-full opacity-35 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(82,107,255,0.45) 0%, rgba(148,117,255,0.22) 50%, transparent 75%)",
              }}
              aria-hidden="true"
            />
            <HeroCanvas />
            <div className="pointer-events-none absolute right-8 bottom-8 border border-hairline bg-background/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-lavender">
              Interactive 3D // Pointer Reactive
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator & Discipline Anchor */}
        <div className="flex flex-col gap-4 border-t border-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <a
            href="#about"
            onClick={(e) => handleScrollTo(e, "#about")}
            className="group inline-flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
          >
            <span className="relative flex h-8 w-px overflow-hidden bg-hairline">
              <span className="aeris-scroll-line h-full w-full bg-electric" />
            </span>
            <span>Scroll to explore</span>
          </a>

          <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
            <span>04+ Products Built</span>
            <span className="text-electric">·</span>
            <span>Full-Stack Development</span>
            <span className="text-violet">·</span>
            <span>AI Engineering</span>
          </div>
        </div>
      </div>
    </section>
  );
}
