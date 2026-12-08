"use client";

import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ParallaxFrame } from "@/components/animations/parallax-frame";
import { ProjectScreenStage } from "@/components/animations/project-screen-stage";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { EditorialRule } from "@/components/ui/editorial-rule";
import { AERIS_HOVER_TRANSITION } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";
import type { StudioStudy } from "@/types";

const PROJECTS: readonly StudioStudy[] = [
  {
    index: "01",
    title: "Optics CRM",
    category: "Business Management System",
    classification: "Desktop · Electron",
    summary:
      "A custom offline-first CRM and management system built for an optical retail business. It streamlines billing, customer records, prescriptions, orders, inventory, and sales through a unified desktop application.",
    imageSrc: "/images/optics-crm.png",
    imageAlt: "Optics CRM financial and revenue analytics dashboard",
    images: [
      {
        src: "/images/optics-crm.png",
        alt: "Optics CRM finance and revenue analytics view",
      },
      {
        src: "/images/optics-crm1.png",
        alt: "Optics CRM billing and customer management screen",
      },
      {
        src: "/images/optics-crm2.png",
        alt: "Optics CRM order and prescription workflow view",
      },
      {
        src: "/images/optics-crm3.png",
        alt: "Optics CRM inventory and retail operations overview",
      },
    ],
    url: "https://github.com/shafee777/Optics_crm",
    stack: ["Electron", "React 19", "PostgreSQL"],
    accent: "electric",
    featured: true,
  },
  {
    index: "02",
    title: "PrivateOps",
    category: "Privacy-First Productivity Application",
    classification: "Full-Stack · Semantic Search",
    summary:
      "A privacy-focused personal document and knowledge management application designed to organize important information securely. It combines document processing, OCR, automatic categorization, and semantic search to make personal information easier to manage and retrieve.",
    imageSrc: "/images/privateops.png",
    imageAlt: "PrivateOps personal intelligence center and semantic search dashboard",
    images: [
      {
        src: "/images/privateops.png",
        alt: "PrivateOps personal intelligence center and retrieval interface",
      },
      {
        src: "/images/privateops2.png",
        alt: "PrivateOps knowledge vault and document management view",
      },
      {
        src: "/images/privateops3.png",
        alt: "PrivateOps notes and organized information view",
      },
    ],
    url: "https://github.com/shafee777/PrivateOps",
    stack: ["React", "Node.js", "SQL", "Sentence Transformers", "JWT"],
    accent: "violet",
  },
  {
    index: "03",
    title: "CPAI — Competitive Programming Analytics",
    category: "Developer Analytics Platform",
    classification: "Full-Stack · ML Engine",
    summary:
      "A competitive programming analytics platform that brings LeetCode, Codeforces, and CodeChef performance into one dashboard. It tracks contest history, ratings, activity, and problem-solving patterns, with a recommendation engine that identifies weak topics and suggests relevant problems.",
    imageSrc: "/images/cpai.png",
    imageAlt: "CPAI unified competitive programming dashboard with activity heatmap and rating graph",
    images: [
      {
        src: "/images/cpai.png",
        alt: "CPAI unified dashboard showing problems solved, heatmap, and ratings",
      },
      {
        src: "/images/cpai2.png",
        alt: "CPAI contest history and platform analytics view",
      },
      {
        src: "/images/cpai3.png",
        alt: "CPAI problem recommendations and topic analysis view",
      },
    ],
    url: "https://github.com/shafee777/CP_Tracker",
    stack: ["React", "Node.js", "Express", "MongoDB", "Python", "Machine Learning"],
    accent: "lavender",
  },
  {
    index: "04",
    title: "Optii",
    category: "Optical E-commerce Platform",
    classification: "E-Commerce · Full-Stack",
    summary:
      "A modern optical e-commerce platform designed to simplify online eyewear shopping. It combines product discovery, filtering, a guided lens selection experience, appointment booking, and an administrative catalog management system.",
    imageSrc: "/images/optii.png",
    imageAlt: "Optii optical e-commerce storefront featuring architectural eyewear collections",
    images: [
      {
        src: "/images/optii.png",
        alt: "Optii optical e-commerce storefront hero and collection navigation",
      },
      {
        src: "/images/optii2.png",
        alt: "Optii eyewear catalog discovery and lens selection experience",
      },
      {
        src: "/images/optii3.png",
        alt: "Optii appointment booking and administrative catalog view",
      },
    ],
    url: "https://github.com/shafee777/Vision_Tvr",
    stack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    accent: "electric",
  },
];

/**
 * Selected Work section showcasing built software projects with multi-screen
 * interactive previews, asymmetrical editorial framing, and Motion hover states.
 */
export function SelectedWorkSection() {
  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-hairline bg-surface/40"
    >
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12 md:py-36">
        <EditorialRule
          labelLeft="03 / Selected Work"
          labelRight="Built Projects"
          accent="lavender"
        />

        <div className="mt-14 flex flex-col justify-between gap-6 lg:mt-18 lg:flex-row lg:items-end">
          <ScrollReveal>
            <h2
              id="work-heading"
              className="max-w-2xl font-display text-[clamp(1.85rem,4.2vw,3.8rem)] font-bold leading-[1.04] tracking-[-0.03em] text-foreground"
            >
              Practical systems built from problem to product.
            </h2>
          </ScrollReveal>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Selected full-stack applications, business software, and AI-enabled tools—hover across
            each preview to inspect multiple screens.
          </p>
        </div>

        {/* Featured Wide Project */}
        {featuredProject && (
          <ScrollReveal className="mt-14">
            <motion.article
              whileHover={{ y: -4 }}
              transition={AERIS_HOVER_TRANSITION}
              className="group grid grid-cols-1 border border-hairline bg-background transition-colors hover:border-electric/70 lg:grid-cols-12"
            >
              <div className="relative lg:col-span-7">
                <ParallaxFrame speed={18} className="relative aspect-[16/10] w-full">
                  <ProjectScreenStage
                    screens={
                      featuredProject.images ?? [
                        { src: featuredProject.imageSrc, alt: featuredProject.imageAlt },
                      ]
                    }
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    priority
                  />
                </ParallaxFrame>
              </div>

              <div className="flex flex-col justify-between gap-8 p-8 lg:col-span-5 lg:p-10">
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className="text-electric">{`${featuredProject.index} // FEATURED`}</span>
                    <span className="border border-hairline px-2.5 py-1 text-[10px] text-lavender">
                      {featuredProject.classification}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                      {featuredProject.category}
                    </p>
                    <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">
                      {featuredProject.title}
                    </h3>
                    <p className="text-base leading-relaxed text-muted">{featuredProject.summary}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-hairline pt-6">
                  <ul className="flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-lavender/85">
                    {featuredProject.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                  <a
                    href={featuredProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${featuredProject.title} on GitHub`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline text-foreground transition-colors group-hover:border-electric group-hover:bg-electric focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
                  >
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.article>
          </ScrollReveal>
        )}

        {/* Secondary Staggered Projects */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {secondaryProjects.map((project, idx) => (
            <ScrollReveal key={project.index} delay={idx * 0.08}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={AERIS_HOVER_TRANSITION}
                className={cn(
                  "group flex h-full flex-col border border-hairline bg-background transition-colors",
                  project.accent === "violet"
                    ? "hover:border-violet/70"
                    : project.accent === "lavender"
                      ? "hover:border-lavender/70"
                      : "hover:border-electric/70"
                )}
              >
                <ParallaxFrame speed={16} className="relative aspect-[16/10] w-full">
                  <ProjectScreenStage
                    screens={
                      project.images ?? [{ src: project.imageSrc, alt: project.imageAlt }]
                    }
                    sizes="(max-width: 1024px) 100vw, 48vw"
                  />
                </ParallaxFrame>

                <div className="flex flex-1 flex-col justify-between gap-8 p-8">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em]">
                      <span
                        className={
                          project.accent === "violet"
                            ? "text-violet"
                            : project.accent === "lavender"
                              ? "text-lavender"
                              : "text-electric"
                        }
                      >
                        {`${project.index} // PROJECT`}
                      </span>
                      <span className="text-muted">{project.classification}</span>
                    </div>

                    <p className="font-mono text-xs uppercase tracking-[0.15em] text-subtle">
                      {project.category}
                    </p>
                    <h3 className="font-display text-2xl font-bold tracking-tight text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">{project.summary}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-hairline pt-5">
                    <ul className="flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center border border-hairline text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric",
                        project.accent === "violet"
                          ? "group-hover:border-violet group-hover:bg-violet"
                          : project.accent === "lavender"
                            ? "group-hover:border-lavender group-hover:bg-lavender group-hover:text-background"
                            : "group-hover:border-electric group-hover:bg-electric"
                      )}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
