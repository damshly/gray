import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  footerNavLinks,
  footerServiceLinks,
  legalLinks,
} from "@/config/navigation";
import { Badge } from "@/components/ui";
import { ResponsiveImage } from "@/components/ui/responsive-image";

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/15 bg-brand-ink text-white pt-20 pb-16 overflow-hidden z-20">
      {/* Subtle Top Divider & Glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

      {/* Background Grid & Subtle Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col gap-12">
        {/* Main Footer Navigation & Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-white/20">
          {/* Brand Col (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link href="/" className="inline-block group">
              <div className="inline-flex items-center gap-2 p-2.5 px-4 rounded-2xl bg-white/10 border border-white/30 backdrop-blur-md shadow-md transition-all duration-300 group-hover:scale-102 group-hover:bg-brand-ink/40">
                <ResponsiveImage
                  src="/logo.png"
                  alt={siteConfig.name}
                  width={220}
                  height={94}
                  sizes="220px"
                  className="h-16 sm:h-[4.5rem] w-auto max-w-[220px] object-contain"
                />
              </div>
            </Link>

            <p className="text-white/90 text-sm sm:text-base leading-relaxed max-w-sm font-medium">
              Saubere Räume. Gepflegte Objekte. Reinigungsservice in Rottweil und Umgebung.
            </p>

            <div className="flex items-center gap-3">
              <Badge variant="glass" size="sm" pulseDot pulseDotColor="bg-white">
                <span className="text-white font-semibold">Rottweil & Umgebung</span>
              </Badge>
            </div>
          </div>

          {/* Navigation Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-white border-b border-white/25 pb-2">
              Navigation
            </h2>
            <ul className="space-y-3 text-sm text-white/90 font-semibold">
              {footerNavLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-start gap-2 hover:text-white transition-all duration-300 hover:translate-x-1.5 group"
                  >
                    <span className="text-white/50 group-hover:text-white transition-colors mt-0.5">›</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-white border-b border-white/25 pb-2">
              Leistungen
            </h2>
            <ul className="space-y-3 text-sm text-white/90 font-semibold">
              {footerServiceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-start gap-2 hover:text-white transition-all duration-300 hover:translate-x-1.5 group"
                  >
                    <span className="text-white/50 group-hover:text-white transition-colors mt-0.5">›</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Card (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h2 className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-white border-b border-white/25 pb-2">
              Kontakt
            </h2>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-ink/35 border border-white/25 text-white">
                <div className="p-2 rounded-lg bg-brand-ink/40 text-white">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] uppercase tracking-wider text-white/75 font-bold">
                    Einsatzgebiet
                  </span>
                  <span className="text-xs sm:text-sm font-bold">
                    {siteConfig.contact.city} und Umgebung
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-ink/25 border border-white/20 text-white/90">
                <div className="p-2 rounded-lg bg-brand-ink/40">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] uppercase tracking-wider text-white/75 font-bold">
                    Telefon
                  </span>
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-xs sm:text-sm font-bold underline-offset-4 hover:underline">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-ink/25 border border-white/20 text-white/90">
                <div className="p-2 rounded-lg bg-brand-ink/40">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[12px] uppercase tracking-wider text-white/75 font-bold">
                    E-Mail
                  </span>
                  <a href={`mailto:${siteConfig.contact.email}`} className="break-all text-xs sm:text-sm font-bold underline-offset-4 hover:underline">
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>

              <Link
                href="/kontakt"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-white/60 bg-white/10 px-4 py-3 text-sm font-bold uppercase tracking-wider transition-colors duration-300 hover:bg-white hover:text-brand-ink"
              >
                Anfrage stellen
              </Link>
            </div>
          </div>
        </div>

        {/* 2. Bottom Bar: Copyright & Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/80 font-medium">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Alle Rechte vorbehalten.
          </p>

          <div className="flex items-center gap-6">
            {legalLinks.map((link, idx) => (
              <React.Fragment key={link.name}>
                {idx > 0 && <span className="text-white/40">•</span>}
                <Link
                  href={link.href}
                  className="inline-block py-1.5 hover:text-white transition-colors underline-offset-4 hover:underline"
                >
                  {link.name}
                </Link>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
