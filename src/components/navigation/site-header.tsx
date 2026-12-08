"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLenis } from "@/hooks/use-lenis";
import { AERIS_HOVER_TRANSITION, AERIS_TRANSITION } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";
import type { NavItem } from "@/types";

const NAV_ITEMS: readonly NavItem[] = [
  { index: "01", label: "About", href: "#about" },
  { index: "02", label: "Services", href: "#services" },
  { index: "03", label: "Work", href: "#work" },
  { index: "04", label: "Contact", href: "#contact" },
];

/**
 * Fixed personal portfolio header with Motion hover indicators,
 * electric-blue CTA, and accessible responsive navigation drawer.
 */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    setMenuOpen(false);
    if (lenis) {
      event.preventDefault();
      lenis.scrollTo(href, { offset: -72 });
    }
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        scrolled || menuOpen
          ? "border-b border-hairline bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:h-20 md:px-12">
        <a
          href="#top"
          onClick={(e) => handleAnchorClick(e, "#top")}
          className="group inline-flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
          aria-label="Mohamed Shafee M Home"
        >
          <span className="h-2 w-2 shrink-0 bg-electric transition-transform duration-300 group-hover:scale-125" />
          <span className="font-display text-base font-bold tracking-[0.22em] whitespace-nowrap text-foreground uppercase">
            Mohamed Shafee M
          </span>
          <span className="hidden border-l border-hairline pl-3 font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-lavender/75 uppercase sm:inline md:hidden xl:inline">
            Full-Stack · AI
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <motion.a
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              whileHover={{ y: -1 }}
              transition={AERIS_HOVER_TRANSITION}
              className="group relative inline-flex items-baseline gap-2 py-1.5 text-xs tracking-[0.15em] whitespace-nowrap text-muted uppercase transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
            >
              <span className="font-mono text-[10px] text-electric transition-colors group-hover:text-lavender">
                {item.index}
              </span>
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-electric transition-transform duration-300 group-hover:scale-x-100"
              />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <motion.a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, "#contact")}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={AERIS_HOVER_TRANSITION}
            className="hidden shrink-0 items-center gap-2 border border-electric bg-electric/12 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] whitespace-nowrap text-foreground transition-colors hover:bg-electric hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-lavender md:inline-flex"
          >
            <span>Start Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-lavender" aria-hidden="true" />
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline-strong bg-surface/60 text-foreground transition-colors hover:border-electric focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric md:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={AERIS_TRANSITION}
            className="overflow-hidden border-b border-hairline bg-surface md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col divide-y divide-hairline px-6 pt-2 pb-8"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="flex items-center justify-between py-4 text-sm tracking-[0.16em] text-foreground uppercase transition-colors hover:text-lavender focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-electric"
                >
                  <span className="font-display text-lg font-semibold">{item.label}</span>
                  <span className="font-mono text-xs text-electric">{item.index}</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, "#contact")}
                className="mt-6 inline-flex items-center justify-center gap-2 bg-electric px-5 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-foreground"
              >
                <span>Start Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
