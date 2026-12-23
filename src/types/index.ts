export interface MegaMenuServiceItem {
  number: string;
  label: string;
  href: string;
  color: string;
  description: string;
}

export interface MegaMenuSectorItem {
  label: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
  megaMenu?: "services" | "sectors";
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface SubActivity {
  title: string;
  description: string;
}

export interface EngagementModel {
  title: string;
  description: string;
}

export interface ServicePillar {
  number: string;
  title: string;
  slug: string;
  color: string;
  image: string;
  tagline: string;
  description: string;
  overview: string[];
  subActivities: SubActivity[];
  audiences: string[];
  engagementModels: EngagementModel[];
  relatedSectors: string[];
  faqs: FAQ[];
  metaDescription: string;
  keywords: string[];
}

export interface SectorHighlight {
  title: string;
  description: string;
}

export interface Sector {
  title: string;
  slug: string;
  image: string;
  description: string;
  context: string[];
  pillars: string[];
  highlights: SectorHighlight[];
  faqs: FAQ[];
  insightCategories: string[];
}

export interface Feature {
  title: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface ApproachStep {
  number: number;
  title: string;
  description: string;
}
