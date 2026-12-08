"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EditorialRule } from "@/components/ui/editorial-rule";
import { AERIS_HOVER_TRANSITION } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

const INQUIRY_TOPICS = [
  "Web & Full-Stack Development",
  "AI Integration & GenAI",
  "Backend & API Engineering",
  "SaaS & Business Systems",
  "Product Engineering — MVP",
] as const;

/**
 * Interactive Contact section allowing prospective clients to pre-select
 * a service focus and initiate a direct email conversation.
 */
export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);

  const mailtoHref = `mailto:Shafeemohamed810@gmail.com?subject=${encodeURIComponent(
    `Project Inquiry — ${selectedTopic}`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-surface"
    >
      <div
        className="pointer-events-none absolute right-[-12%] bottom-[-25%] h-[480px] w-[480px] rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #526BFF 0%, transparent 72%)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <EditorialRule labelLeft="04 / Contact" labelRight="Start a Conversation" accent="electric" />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <ScrollReveal>
              <h2
                id="contact-heading"
                className="max-w-[14ch] font-display text-[clamp(2rem,5.2vw,4.6rem)] font-bold leading-[0.98] tracking-[-0.035em] text-foreground"
              >
                Let&apos;s build something{" "}
                <span className="text-lavender">meaningful.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <p className="max-w-xl text-base leading-relaxed text-muted md:text-lg">
                Have an idea, a business challenge, or a product you want to bring to life?
                Let&apos;s discuss how I can help turn it into a working solution.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lavender">
                  Focus Area
                </p>
                <div className="flex flex-wrap gap-2.5" role="group" aria-label="Select project focus">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = topic === selectedTopic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        aria-pressed={active}
                        className={cn(
                          "border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender",
                          active
                            ? "border-electric bg-electric text-foreground"
                            : "border-hairline bg-background/50 text-muted hover:border-lavender/50 hover:text-foreground"
                        )}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-5 lg:flex lg:justify-end">
            <ScrollReveal delay={0.14} className="w-full max-w-md">
              <div className="border border-hairline-strong bg-background p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                  Direct Email
                </p>
                <p className="mt-2 font-display text-xl font-semibold text-foreground">
                  {selectedTopic}
                </p>
                <p className="mt-2 text-sm text-muted">
                  Reach out directly to discuss project scope, timeline, and technical approach.
                </p>

                <motion.a
                  href={mailtoHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={AERIS_HOVER_TRANSITION}
                  className="mt-8 inline-flex w-full items-center justify-between bg-electric px-6 py-4 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-violet focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender"
                >
                  <span>Shafeemohamed810@gmail.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
