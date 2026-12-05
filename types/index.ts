import { ComponentType, SVGProps } from "react";

export interface NavDropdownItem {
  name: string;
  href: string;
  description?: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  badge?: string;
}

export interface NavSubGroup {
  title: string;
  items: NavDropdownItem[];
}

export interface NavLink {
  name: string;
  href: string;
  dropdown?: NavSubGroup[];
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceSection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  benefits?: ServiceBenefit[];
  note?: string;
}

export interface ServiceCta {
  title: string;
  paragraphs: string[];
  note?: string;
}

export interface SubService {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  imageSrc: string;
  imageAlt: string;
  heroTitle: string;
  subtitle: string;
  intro: string[];
  sections: ServiceSection[];
  faqs: FaqItem[];
  cta: ServiceCta;
  metaTitle: string;
  metaDescription: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  heroTitle: string;
  intro: string[];
  sections: ServiceSection[];
  faqs: FaqItem[];
  cta: ServiceCta;
  imageSrc: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  metaTitle: string;
  metaDescription: string;
  subServices: SubService[];
}

export interface ReasonItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TrustPoint {
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface HomeServiceItem {
  id: string;
  title: string;
  description: string;
  items: string[];
  href: string;
  linkLabel: string;
  imageSrc: string;
  imageAlt: string;
}

export interface IconContentItem {
  id: string;
  title: string;
  description: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SiteContact {
  phone: string;
  phoneDisplay: string;
  email: string;
  /** Structured parts for LocalBusiness structured data. */
  street: string;
  postalCode: string;
  /** Single-line address rendered on the contact page. */
  address: string;
  city: string;
  region: string;
  country: string;
}

export interface SiteConfig {
  name: string;
  brandShort: string;
  tagline: string;
  description: string;
  contact: SiteContact;
}
