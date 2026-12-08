import { cn } from "@/lib/utils/cn";

interface EditorialRuleProps {
  className?: string;
  labelLeft?: string;
  labelRight?: string;
  accent?: "electric" | "violet" | "lavender";
}

const DOT_CLASS = {
  electric: "bg-electric",
  violet: "bg-violet",
  lavender: "bg-lavender",
} as const;

/**
 * Architectural 1px hairline divider with optional mono metadata and accent index dot.
 */
export function EditorialRule({
  className,
  labelLeft,
  labelRight,
  accent = "electric",
}: EditorialRuleProps) {
  return (
    <div className={cn("w-full", className)}>
      {(labelLeft || labelRight) && (
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="inline-flex items-center gap-2.5">
            <span className={cn("h-1.5 w-1.5", DOT_CLASS[accent])} aria-hidden="true" />
            <span>{labelLeft}</span>
          </span>
          <span className="text-lavender/80">{labelRight}</span>
        </div>
      )}
      <div className="h-px w-full bg-hairline" aria-hidden="true" />
    </div>
  );
}
