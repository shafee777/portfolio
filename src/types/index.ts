export type AccentTone = "electric" | "violet" | "lavender";

export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export interface StudioCapability {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  deliverables: readonly string[];
  accent: AccentTone;
}

export interface ProjectScreen {
  src: string;
  alt: string;
}

export interface StudioStudy {
  index: string;
  title: string;
  category: string;
  classification: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  images?: readonly ProjectScreen[];
  url: string;
  stack: readonly string[];
  accent: AccentTone;
  featured?: boolean;
}
