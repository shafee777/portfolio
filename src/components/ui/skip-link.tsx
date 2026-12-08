import { cn } from "@/lib/utils/cn";

interface SkipLinkProps {
  href?: string;
  className?: string;
}

/**
 * Accessible keyboard skip link allowing screen-reader and keyboard users
 * to jump directly to the main page landmark.
 */
export function SkipLink({ href = "#main-content", className }: SkipLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50",
        "border border-hairline-strong bg-background px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground",
        "focus:outline-none focus-visible:ring-1 focus-visible:ring-foreground",
        className
      )}
    >
      Skip to content
    </a>
  );
}
