import Image from "next/image";
import { ParallaxFrame } from "@/components/animations/parallax-frame";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EditorialRule } from "@/components/ui/editorial-rule";

const TECH_STACK_GROUPS = [
  {
    index: "01",
    label: "Frontend & UI",
    accentClass: "text-electric",
    detail: "Next.js, React, TypeScript, Tailwind CSS, Three.js",
  },
  {
    index: "02",
    label: "Backend & Databases",
    accentClass: "text-violet",
    detail: "Node.js, Python, PostgreSQL, REST APIs, GraphQL",
  },
  {
    index: "03",
    label: "AI / GenAI & Tools",
    accentClass: "text-lavender",
    detail: "OpenAI / LLM APIs, RAG, Docker, Git, Vercel",
  },
] as const;

/**
 * Asymmetrical editorial About section pairing personal developer positioning with
 * parallax visual storytelling and categorized technology stack groups.
 */
export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-hairline bg-surface/55"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <EditorialRule labelLeft="01 / About" labelRight="Chennai, India" accent="violet" />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Asymmetrical Left Column: Editorial Visual & Coordinates */}
          <div className="min-w-0 lg:col-span-5">
            <ScrollReveal>
              <div className="border border-hairline bg-background p-3">
                <ParallaxFrame speed={22} className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/about-studio-vessel.jpg"
                    alt="Refractive obsidian and lavender glass prism symbolizing engineering and AI synthesis"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </ParallaxFrame>
                <div className="mt-3 flex items-center justify-between border-t border-hairline pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  <span>BASED IN // CHENNAI, INDIA</span>
                  <span className="text-lavender">FULL-STACK × AI × PRODUCT</span>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Asymmetrical Right Column: Expressive Typography & Personal Ledger */}
          <div className="flex min-w-0 flex-col justify-between gap-12 lg:col-span-7 lg:pt-8">
            <div className="space-y-8">
              <ScrollReveal>
                <h2
                  id="about-heading"
                  className="font-display text-[clamp(1.85rem,4.4vw,4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
                >
                  Engineering ideas.{" "}
                  <span className="text-lavender">Shipping real products.</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.08}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <p className="text-base leading-relaxed text-muted">
                    I&apos;m Mohamed Shafee, a Computer Science and Engineering student at Chennai
                    Institute of Technology and an independent developer passionate about building
                    software that solves real-world problems.
                  </p>
                  <p className="text-base leading-relaxed text-muted">
                    I work across full-stack development and AI engineering, taking ideas from
                    problem discovery and architecture to implementation. My approach combines
                    engineering fundamentals, product thinking, and practical experimentation to
                    create useful digital products.
                  </p>
                </div>
              </ScrollReveal>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline bg-background/45">
              {TECH_STACK_GROUPS.map((pillar, idx) => (
                <ScrollReveal key={pillar.index} delay={idx * 0.06}>
                  <div className="grid grid-cols-1 gap-3 px-4 py-6 sm:grid-cols-12 sm:items-baseline sm:px-6">
                    <span
                      className={`font-mono text-xs tracking-[0.18em] sm:col-span-2 ${pillar.accentClass}`}
                    >
                      {pillar.index}
                    </span>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-foreground sm:col-span-4">
                      {pillar.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted sm:col-span-6">
                      {pillar.detail}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
