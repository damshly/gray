import { NavLink } from "@/types";
import { servicesData } from "@/config/services";

export const mainNavLinks: NavLink[] = [
  { name: "Start", href: "/#start" },
  {
    name: "Leistungen",
    href: "/leistungen",
    dropdown: servicesData.map((service) => ({
      title: service.title,
      items: [
        {
          name: `Alle: ${service.title}`,
          href: `/leistungen/${service.slug}`,
          description: service.subtitle,
        },
        ...service.subServices.map((sub) => ({
          name: sub.title,
          href: `/leistungen/${service.slug}/${sub.slug}`,
          description: sub.shortDesc,
        })),
      ],
    })),
  },
  { name: "Über uns", href: "/#ueber-uns" },
  { name: "Kontakt", href: "/#kontakt" },
];

export const footerNavLinks: NavLink[] = [
  ...mainNavLinks,
  { name: "FAQ", href: "/#faq" },
];

export const footerServiceLinks: NavLink[] = [
  {
    name: "Unterhalts- & Gebäudereinigung",
    href: "/leistungen/unterhalts-gebaeudereinigung",
  },
  {
    name: "Glas- & Fassadenreinigung",
    href: "/leistungen/glas-fassadenreinigung",
  },
  {
    name: "Grund- & Spezialreinigung",
    href: "/leistungen/grund-spezialreinigung",
  },
];

export const legalLinks: NavLink[] = [
  { name: "Impressum", href: "/impressum" },
  { name: "Datenschutz", href: "/datenschutz" },
];
