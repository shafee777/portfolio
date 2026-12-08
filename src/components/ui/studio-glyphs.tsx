import type { AccentTone } from "@/types";

interface ServiceGlyphProps {
  serviceId: string;
  accent: AccentTone;
  className?: string;
}

const ACCENT_HEX: Record<AccentTone, { primary: string; secondary: string }> = {
  electric: { primary: "#526BFF", secondary: "#C7B8FF" },
  violet: { primary: "#9475FF", secondary: "#526BFF" },
  lavender: { primary: "#C7B8FF", secondary: "#9475FF" },
};

/**
 * Custom architectural vector emblems for each freelance engineering service.
 */
export function ServiceGlyph({ serviceId, accent, className }: ServiceGlyphProps) {
  const { primary, secondary } = ACCENT_HEX[accent];

  switch (serviceId) {
    case "web-fullstack":
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <rect x="28" y="36" width="184" height="168" stroke={secondary} strokeOpacity="0.3" />
          <line x1="28" y1="74" x2="212" y2="74" stroke={secondary} strokeOpacity="0.3" />
          <line x1="108" y1="74" x2="108" y2="204" stroke={secondary} strokeOpacity="0.3" />
          <rect x="44" y="92" width="48" height="92" stroke={primary} strokeWidth="1.5" />
          <rect x="126" y="92" width="70" height="40" fill={primary} fillOpacity="0.16" stroke={primary} />
          <line x1="126" y1="152" x2="196" y2="152" stroke={secondary} strokeOpacity="0.6" />
          <line x1="126" y1="170" x2="174" y2="170" stroke={secondary} strokeOpacity="0.4" />
          <circle cx="46" cy="55" r="4" fill={primary} />
        </svg>
      );

    case "saas-business":
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="120" r="82" stroke={secondary} strokeOpacity="0.28" />
          <ellipse
            cx="120"
            cy="120"
            rx="82"
            ry="34"
            transform="rotate(-24 120 120)"
            stroke={primary}
            strokeWidth="1.5"
          />
          <ellipse
            cx="120"
            cy="120"
            rx="82"
            ry="34"
            transform="rotate(32 120 120)"
            stroke={secondary}
            strokeOpacity="0.6"
          />
          <circle cx="120" cy="120" r="18" fill={primary} fillOpacity="0.22" stroke={primary} />
          <circle cx="178" cy="84" r="4" fill={secondary} />
          <circle cx="66" cy="158" r="3" fill={primary} />
        </svg>
      );

    case "product-mvp":
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <polygon
            points="120,30 202,174 38,174"
            stroke={secondary}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <polygon
            points="120,66 176,162 64,162"
            fill={primary}
            fillOpacity="0.14"
            stroke={primary}
            strokeWidth="1.5"
          />
          <line x1="120" y1="30" x2="120" y2="206" stroke={secondary} strokeOpacity="0.3" />
          <circle cx="120" cy="130" r="12" fill="#F5F4F0" fillOpacity="0.9" />
        </svg>
      );

    case "backend-api":
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <polygon
            points="120,32 196,76 196,164 120,208 44,164 44,76"
            stroke={secondary}
            strokeOpacity="0.35"
          />
          <polygon
            points="120,60 172,90 172,150 120,180 68,150 68,90"
            stroke={primary}
            strokeWidth="1.5"
            fill={primary}
            fillOpacity="0.12"
          />
          <line x1="120" y1="32" x2="120" y2="208" stroke={secondary} strokeOpacity="0.35" />
          <line x1="44" y1="76" x2="196" y2="164" stroke={secondary} strokeOpacity="0.35" />
          <line x1="196" y1="76" x2="44" y2="164" stroke={secondary} strokeOpacity="0.35" />
          <circle cx="120" cy="120" r="7" fill={primary} />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
          <circle cx="120" cy="120" r="76" stroke={secondary} strokeOpacity="0.25" strokeDasharray="4 6" />
          <circle cx="120" cy="120" r="46" stroke={primary} strokeOpacity="0.7" />
          <path
            d="M44 120 C76 74, 164 166, 196 120"
            stroke={primary}
            strokeWidth="1.75"
          />
          <path
            d="M44 120 C76 166, 164 74, 196 120"
            stroke={secondary}
            strokeOpacity="0.65"
            strokeWidth="1.25"
          />
          <circle cx="80" cy="100" r="4" fill={primary} />
          <circle cx="160" cy="140" r="4" fill={secondary} />
          <circle cx="120" cy="120" r="6" fill="#F5F4F0" />
        </svg>
      );
  }
}
