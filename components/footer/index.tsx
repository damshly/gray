import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  footerNavLinks,
  footerServiceLinks,
  legalLinks,
} from "@/config/navigation";
import { Label } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="on-dark relative z-20 w-full overflow-hidden bg-cobalt-950 text-white">
      <div className="h-px w-full bg-brass-400" aria-hidden="true" />

      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 pb-10 pt-16 sm:px-12 lg:px-20 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={160}
                height={50}
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-cobalt-100 sm:text-base">
              Saubere Räume. Gepflegte Objekte. Reinigungsservice in Rottweil
              und Umgebung.
            </p>

            <Label tone="onDark" dash>
              Rottweil &amp; Umgebung
            </Label>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="label-engraved border-b border-white/15 pb-3 text-white/60">
              Navigation
            </h2>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {footerNavLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-cobalt-100 transition-colors duration-300 hover:text-brass-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 bg-brass-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <h2 className="label-engraved border-b border-white/15 pb-3 text-white/60">
              Leistungen
            </h2>
            <ul className="flex flex-col gap-3 text-sm font-medium">
              {footerServiceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-cobalt-100 transition-colors duration-300 hover:text-brass-300"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 bg-brass-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4 lg:col-span-3">
            <h2 className="label-engraved border-b border-white/15 pb-3 text-white/60">
              Kontakt
            </h2>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brass-400"
                  aria-hidden="true"
                />
                <span className="font-medium text-cobalt-100">
                  {siteConfig.contact.city} und Umgebung
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="label-engraved text-white/50">Telefon</span>
                <span className="text-cobalt-100">Auf Anfrage</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="label-engraved text-white/50">E-Mail</span>
                <span className="text-cobalt-100">Über das Kontaktformular</span>
              </div>

              <Link
                href="/kontakt"
                className="label-engraved mt-2 inline-flex w-fit items-center gap-2 rounded-[3px] border border-brass-400 bg-brass-400 px-4 py-2.5 text-cobalt-950 transition-colors duration-300 hover:border-brass-300 hover:bg-brass-300"
              >
                Anfrage stellen
              </Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 text-xs text-cobalt-300 sm:flex-row sm:items-center sm:text-sm">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Alle Rechte
            vorbehalten.
          </p>

          <div className="flex items-center gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="underline-offset-4 transition-colors hover:text-brass-300 hover:underline"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
