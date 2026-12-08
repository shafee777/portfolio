"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "@/hooks/use-lenis";

/**
 * Architectural 12-column portfolio footer with Lenis back-to-top navigation.
 */
export function SiteFooter() {
  const lenis = useLenis();

  const handleBackToTop = () => {
    if (lenis) {
      lenis.scrollTo("#top");
      return;
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis) return;
    event.preventDefault();
    lenis.scrollTo(href, { offset: -72 });
  };

  return (
    <footer className="border-t border-hairline bg-background">
      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-12 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="space-y-3 md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-electric" aria-hidden="true" />
              <span className="font-display text-lg font-bold tracking-[0.22em] text-foreground uppercase">
                Mohamed Shafee M
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Full-Stack Developer, AI Engineer, and Product Builder based in Chennai, India —
              building practical web applications, business systems, and intelligent software.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-4 md:col-span-4">
            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Navigation
              </p>
              <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                <li>
                  <a
                    href="#about"
                    onClick={(e) => handleAnchorClick(e, "#about")}
                    className="transition-colors hover:text-lavender"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => handleAnchorClick(e, "#services")}
                    className="transition-colors hover:text-lavender"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#work"
                    onClick={(e) => handleAnchorClick(e, "#work")}
                    className="transition-colors hover:text-lavender"
                  >
                    Work
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => handleAnchorClick(e, "#contact")}
                    className="transition-colors hover:text-lavender"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Connect
              </p>
              <ul className="space-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                <li>
                  <a
                    href="https://github.com/shafee777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-lavender"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/mohamed-shafee-m-60b942290/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-lavender"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:Shafeemohamed810@gmail.com"
                    className="transition-colors hover:text-lavender"
                  >
                    Email
                  </a>
                </li>
                <li>Chennai, India</li>
              </ul>
            </div>
          </nav>

          <div className="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 border border-hairline-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-electric hover:text-lavender focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              &copy; Mohamed Shafee M
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
