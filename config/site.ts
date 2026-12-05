import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "MK Reinigung Rottweil",
  brandShort: "MK",
  tagline: "Sauberkeit & Werterhalt",
  description:
    "Reinigungsfirma in Rottweil für Unterhalts-, Glas- & Spezialreinigung. Für Gewerbe und Privatkunden – Umfang und Intervalle individuell abgestimmt.",
  contact: {
    phone: "+491715137159",
    phoneDisplay: "+49 171 5137159",
    email: "info@mkreinigungrottweil.de",
    // Structured fields feed the LocalBusiness structured data; `address` stays
    // the single line rendered on the contact page.
    street: "Neckarstraße 02",
    postalCode: "78628",
    address: "Neckarstraße 02, 78628 Rottweil",
    city: "Rottweil",
    region: "Baden-Württemberg",
    country: "DE",
  },
};
