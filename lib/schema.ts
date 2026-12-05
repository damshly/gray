import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import {
  BASE_URL,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  absoluteUrl,
} from "@/config/seo";

export type JsonLdObject = Record<string, unknown>;

export const BUSINESS_ID = `${BASE_URL}/#business`;
export const WEBSITE_ID = `${BASE_URL}/#website`;
const LOGO_URL = `${BASE_URL}/logo.png`;

const { contact } = siteConfig;

/**
 * The business entity. Deliberately omits `openingHours`, `priceRange`,
 * `aggregateRating` and `review`: none of those facts are confirmed by the
 * client, and inventing them is both a structured-data violation and a
 * consumer-protection problem.
 */
export function localBusinessSchema(): JsonLdObject {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    url: `${BASE_URL}/`,
    description: siteConfig.description,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    logo: LOGO_URL,
    telephone: contact.phone,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      postalCode: contact.postalCode,
      addressLocality: contact.city,
      addressRegion: contact.region,
      addressCountry: contact.country,
    },
    areaServed: [
      { "@type": "City", name: contact.city },
      { "@type": "AdministrativeArea", name: "Landkreis Rottweil" },
    ],
    knowsLanguage: "de",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Reinigungsleistungen",
      itemListElement: servicesData.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          serviceType: service.title,
          url: absoluteUrl(`/leistungen/${service.slug}`),
        },
      })),
    },
  };
}

export function websiteSchema(): JsonLdObject {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${BASE_URL}/`,
    name: SITE_NAME,
    inLanguage: "de",
    publisher: { "@id": BUSINESS_ID },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  /** Path of the parent category route, when this is a sub-service. */
  parentPath?: string;
}

export function serviceSchema({
  name,
  description,
  path,
  parentPath,
}: ServiceSchemaInput): JsonLdObject {
  return {
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    serviceType: name,
    url: absoluteUrl(path),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "City", name: contact.city },
    ...(parentPath
      ? {
          isPartOf: {
            "@type": "Service",
            name: SITE_NAME,
            url: absoluteUrl(parentPath),
          },
        }
      : {}),
    availableLanguage: "de",
  };
}

/** Wraps one or more nodes into a single `@graph` document. */
export function graph(nodes: JsonLdObject[]): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}
