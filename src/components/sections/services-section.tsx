"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EditorialRule } from "@/components/ui/editorial-rule";
import { ServiceGlyph } from "@/components/ui/studio-glyphs";
import { AERIS_HOVER_TRANSITION, AERIS_TRANSITION } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";
import type { AccentTone, StudioCapability } from "@/types";

const SERVICES: readonly StudioCapability[] = [
  {
    id: "web-fullstack",
    index: "01",
    title: "Web & Full-Stack Development",
    subtitle: "Responsive Web Applications",
    summary:
      "Design and develop responsive, production-ready web applications using modern frontend and backend technologies.",
    deliverables: [
      "Custom websites and web applications",
      "Responsive frontend development",
      "Full-stack application development",
      "Database integration",
    ],
    accent: "electric",
  },
  {
    id: "ai-genai",
    index: "02",
    title: "AI Integration & GenAI",
    subtitle: "Applied Intelligence & Automation",
    summary:
      "Integrate intelligent AI capabilities into applications to automate workflows and improve user experiences.",
    deliverables: [
      "LLM API integration",
      "AI-powered application features",
      "RAG-based knowledge retrieval",
      "Document processing and intelligent search",
    ],
    accent: "violet",
  },
  {
    id: "backend-api",
    index: "03",
    title: "Backend & API Engineering",
    subtitle: "Scalable Data & Server Systems",
    summary:
      "Build reliable backend systems, APIs, and database architectures that support application functionality.",
    deliverables: [
      "REST API development",
      "Database design and integration",
      "Authentication and authorization",
      "Backend optimization and integrations",
    ],
    accent: "lavender",
  },
  {
    id: "saas-business",
    index: "04",
    title: "SaaS & Business Systems",
    subtitle: "Operational Workflow Software",
    summary:
      "Develop custom digital systems that simplify business operations and replace repetitive manual workflows.",
    deliverables: [
      "Business management systems",
      "Admin dashboards",
      "Booking and appointment systems",
      "Inventory and customer management",
    ],
    accent: "electric",
  },
  {
    id: "product-mvp",
    index: "05",
    title: "Product Engineering — 0 to 1 MVP",
    subtitle: "From Idea to Working Product",
    summary:
      "Turn early-stage ideas into functional digital products through structured engineering and iterative development.",
    deliverables: [
      "MVP architecture and development",
      "Feature implementation",
      "Technical prototyping",
      "Deployment and launch support",
    ],
    accent: "violet",
  },
];

const ACCENT_BORDER: Record<AccentTone, string> = {
  electric: "border-electric",
  violet: "border-violet",
  lavender: "border-lavender",
};

const ACCENT_TEXT: Record<AccentTone, string> = {
  electric: "text-electric",
  violet: "text-violet",
  lavender: "text-lavender",
};

/**
 * Interactive 5-service matrix paired with a live visual stage
 * rendering bespoke geometric SVG diagrams per capability.
 */
export function ServicesSection() {
  const [activeId, setActiveId] = useState<string>(SERVICES[0]?.id ?? "web-fullstack");
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="border-b border-hairline bg-background"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <EditorialRule labelLeft="02 / What I Do" labelRight="Freelance Services" />

        <div className="mt-14 flex flex-col justify-between gap-6 lg:mt-18 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2
              id="services-heading"
              className="max-w-2xl font-display text-[clamp(1.8rem,4.2vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
            >
              Engineering practical software from concept to launch.
            </h2>
          </ScrollReveal>
          <p className="max-w-sm font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Select a service to inspect capabilities &amp; deliverables
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-18 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Discipline List */}
          <div className="min-w-0 divide-y divide-hairline border-y border-hairline lg:col-span-7">
            {SERVICES.map((service, idx) => {
              const isActive = service.id === activeId;
              return (
                <ScrollReveal key={service.id} delay={idx * 0.04}>
                  <motion.button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    onMouseEnter={() => setActiveId(service.id)}
                    aria-pressed={isActive}
                    whileHover={{ x: 4 }}
                    transition={AERIS_HOVER_TRANSITION}
                    className={cn(
                      "group relative flex w-full flex-col gap-4 px-4 py-7 text-left transition-colors sm:px-6",
                      isActive ? "bg-surface/80" : "hover:bg-surface/40"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-y-0 left-0 w-0.5 transition-opacity duration-300",
                        service.accent === "electric" && "bg-electric",
                        service.accent === "violet" && "bg-violet",
                        service.accent === "lavender" && "bg-lavender",
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                      )}
                    />

                    <div className="flex w-full items-start justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "font-mono text-xs tracking-[0.2em]",
                            isActive ? ACCENT_TEXT[service.accent] : "text-subtle"
                          )}
                        >
                          {service.index}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                            {service.title}
                          </h3>
                          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.16em] text-lavender/75">
                            {service.subtitle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={cn(
                          "mt-1 h-4 w-4 shrink-0 transition-transform duration-300",
                          isActive
                            ? `${ACCENT_TEXT[service.accent]} translate-x-0.5 -translate-y-0.5`
                            : "text-subtle group-hover:text-foreground"
                        )}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="max-w-xl pl-8 text-sm leading-relaxed text-muted">
                      {service.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pl-8">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className={cn(
                            "border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors",
                            isActive
                              ? `${ACCENT_BORDER[service.accent]} bg-background/60 text-foreground`
                              : "border-hairline text-muted"
                          )}
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* Inline visual emblem on mobile/tablet */}
                    <div className="mt-2 flex items-center justify-center border border-hairline bg-background/70 p-4 lg:hidden">
                      <ServiceGlyph
                        serviceId={service.id}
                        accent={service.accent}
                        className="h-32 w-32"
                      />
                    </div>
                  </motion.button>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Sticky Desktop Visual Stage */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 border border-hairline bg-surface p-8">
              <div className="flex items-center justify-between border-b border-hairline pb-4 font-mono text-[11px] uppercase tracking-[0.18em]">
                <span className="text-lavender">SERVICE STAGE</span>
                <span className="text-muted">
                  {activeService ? `${activeService.index} / 05` : "01 / 05"}
                </span>
              </div>

              <AnimatePresence mode="wait">
                {activeService && (
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={AERIS_TRANSITION}
                    className="space-y-8 pt-8"
                  >
                    <div className="relative flex aspect-square items-center justify-center border border-hairline bg-background p-10">
                      <div
                        className="pointer-events-none absolute inset-10 rounded-full opacity-30 blur-3xl"
                        style={{
                          background:
                            activeService.accent === "violet"
                              ? "radial-gradient(circle, #9475FF 0%, transparent 72%)"
                              : "radial-gradient(circle, #526BFF 0%, transparent 72%)",
                        }}
                        aria-hidden="true"
                      />
                      <ServiceGlyph
                        serviceId={activeService.id}
                        accent={activeService.accent}
                        className="relative h-60 w-60"
                      />
                    </div>

                    <div className="space-y-3">
                      <p
                        className={cn(
                          "font-mono text-[11px] uppercase tracking-[0.18em]",
                          ACCENT_TEXT[activeService.accent]
                        )}
                      >
                        {activeService.subtitle}
                      </p>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                        {activeService.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {activeService.summary}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
