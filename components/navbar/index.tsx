"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { Phone, Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { mainNavLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavDropdown } from "@/components/ui/nav-dropdown";
import { ResponsiveImage } from "@/components/ui/responsive-image";

const SERVICES_TOGGLE_ID = "desktop-services-toggle";
const SERVICES_PANEL_ID = "desktop-services-panel";
const MOBILE_MENU_ID = "mobile-navigation";
const MOBILE_SERVICES_ID = "mobile-services-panel";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const servicesContainerRef = useRef<HTMLDivElement>(null);
  const servicesToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeDropdown = useCallback(() => setOpenDropdown(null), []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    if (!openDropdown && !mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (mobileMenuOpen) {
        setMobileMenuOpen(false);
        setMobileExpanded(null);
        requestAnimationFrame(() => mobileMenuToggleRef.current?.focus());
        return;
      }

      if (openDropdown) {
        setOpenDropdown(null);
        requestAnimationFrame(() => servicesToggleRef.current?.focus());
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen, openDropdown]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-md bg-white/90 border-b border-charcoal/15 py-3.5 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 group shrink-0" aria-label={`${siteConfig.name} – Startseite`}>
          <ResponsiveImage
            src={isScrolled ? "/logo2.png" : "/logo.png"}
            alt={siteConfig.name}
            width={220}
            height={94}
            sizes="(max-width: 640px) 176px, 220px"
            className={`h-14 sm:h-[4.5rem] lg:h-20 w-auto max-w-[176px] sm:max-w-[200px] lg:max-w-[220px] object-contain transition-all duration-300 group-hover:scale-[1.02] ${
              !isScrolled ? "drop-shadow-md" : ""
            }`}
          />
        </Link>

        <nav aria-label="Hauptnavigation" className="hidden md:flex items-center gap-5 lg:gap-7">
          {mainNavLinks.map((link) => {
            const hasDropdown = !!link.dropdown?.length;
            const isOpen = openDropdown === link.name;

            return (
              <div
                key={link.name}
                ref={hasDropdown ? servicesContainerRef : undefined}
                className="relative flex items-center"
                onMouseEnter={() => {
                  if (hasDropdown) setOpenDropdown(link.name);
                }}
                onMouseLeave={() => {
                  if (hasDropdown) {
                    setOpenDropdown((current) => current === link.name ? null : current);
                  }
                }}
              >
                {hasDropdown ? (
                  <div className="inline-flex items-center gap-1">
                    <Link
                      href={link.href}
                      onClick={closeDropdown}
                      className={`font-semibold text-sm lg:text-base tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all after:duration-300 ${
                        isScrolled
                          ? "text-charcoal/90 hover:text-charcoal after:bg-charcoal"
                          : "text-white/95 hover:text-white after:bg-white drop-shadow-sm"
                      }`}
                    >
                      {link.name}
                    </Link>
                    <button
                      ref={servicesToggleRef}
                      id={SERVICES_TOGGLE_ID}
                      type="button"
                      onClick={() => toggleDropdown(link.name)}
                      aria-expanded={isOpen}
                      aria-controls={SERVICES_PANEL_ID}
                      aria-label={`${link.name} Untermenü ${isOpen ? "schließen" : "öffnen"}`}
                      className={`inline-flex items-center justify-center rounded-md p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                        isScrolled
                          ? "text-charcoal/90 hover:bg-charcoal/10 focus-visible:ring-charcoal"
                          : "text-white/95 hover:bg-white/15 focus-visible:ring-white"
                      }`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                ) : (
                  <Link
                    href={link.href}
                    onClick={closeDropdown}
                    className={`font-semibold text-sm lg:text-base tracking-wide transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] hover:after:w-full after:transition-all after:duration-300 ${
                      isScrolled
                        ? "text-charcoal/90 hover:text-charcoal after:bg-charcoal"
                        : "text-white/95 hover:text-white after:bg-white drop-shadow-sm"
                    }`}
                  >
                    {link.name}
                  </Link>
                )}

                {hasDropdown && link.dropdown && (
                  <NavDropdown
                    id={SERVICES_PANEL_ID}
                    labelledBy={SERVICES_TOGGLE_ID}
                    groups={link.dropdown}
                    isOpen={isOpen}
                    onClose={closeDropdown}
                    containerRef={servicesContainerRef}
                  />
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className={`group inline-flex items-center gap-2 px-3.5 lg:px-4 py-2.5 rounded-lg font-bold text-sm transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isScrolled
                ? "bg-charcoal/5 border border-charcoal/30 text-charcoal hover:bg-charcoal hover:text-white focus-visible:ring-charcoal"
                : "bg-white/15 border border-white/40 text-white hover:bg-white hover:text-charcoal focus-visible:ring-white"
            }`}
          >
            <Phone aria-hidden="true" className="w-4 h-4" />
            <span>Direkt anrufen</span>
          </a>
        </div>

        <div className="flex md:hidden items-center">
          <button
            ref={mobileMenuToggleRef}
            type="button"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setMobileExpanded(null);
            }}
            className={`p-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
              isScrolled
                ? "text-charcoal border border-charcoal/30 bg-white/80 hover:bg-charcoal/10 focus-visible:ring-charcoal"
                : "text-white border border-white/40 bg-black/20 hover:bg-black/30 focus-visible:ring-white"
            }`}
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_MENU_ID}
          >
            {mobileMenuOpen ? <X aria-hidden="true" className="w-6 h-6" /> : <Menu aria-hidden="true" className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id={MOBILE_MENU_ID}
          aria-label="Mobile Navigation"
          className="md:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto px-4 pt-3 pb-5 bg-brand-ink border-b border-white/15 shadow-xl"
        >
          <div className="flex flex-col gap-1">
            {mainNavLinks.map((link) => {
              const hasDropdown = !!link.dropdown?.length;
              const isExpanded = mobileExpanded === link.name;
              const panelId = `${MOBILE_SERVICES_ID}-${link.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

              return (
                <div key={link.name}>
                  {hasDropdown ? (
                    <>
                      <div className="flex items-center gap-1">
                        <Link
                          href={link.href}
                          onClick={() => {
                            setMobileMenuOpen(false);
                            setMobileExpanded(null);
                          }}
                          className="flex-1 px-4 py-3 rounded-lg text-white font-semibold text-base hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          {link.name}
                          <span className="sr-only"> – alle Leistungen anzeigen</span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileExpanded((current) => current === link.name ? null : link.name)}
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          aria-label={`${link.name} Untermenü ${isExpanded ? "schließen" : "öffnen"}`}
                          className="p-3 rounded-lg text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        >
                          <ChevronRight aria-hidden="true" className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-90" : ""}`} />
                        </button>
                      </div>

                      {isExpanded && link.dropdown && (
                        <div id={panelId} className="mt-1 ml-2 sm:ml-4 flex flex-col gap-2 border-l border-white/20 pl-2 sm:pl-3 pb-3">
                          {link.dropdown.map((group) => (
                            <div key={group.title} className="py-1">
                              <Link
                                href={group.items[0]?.href ?? link.href}
                                onClick={() => {
                                  setMobileMenuOpen(false);
                                  setMobileExpanded(null);
                                }}
                                className="block px-3 py-2 rounded-md text-sm font-bold leading-snug text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                              >
                                {group.title}
                              </Link>
                              {group.items.slice(1).map((item) => (
                                <Link
                                  key={item.href}
                                  href={item.href}
                                  onClick={() => {
                                    setMobileMenuOpen(false);
                                    setMobileExpanded(null);
                                  }}
                                  className="flex items-start gap-2 px-3 py-2 rounded-md text-white/85 font-medium text-sm leading-snug hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                >
                                  <ChevronRight aria-hidden="true" className="w-3.5 h-3.5 mt-0.5 text-white/50 shrink-0" />
                                  <span>{item.name}</span>
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileExpanded(null);
                      }}
                      className="flex px-4 py-3 rounded-lg text-white font-semibold text-base hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              );
            })}

            <div className="pt-3 border-t border-white/15 mt-2">
              <a
                href={`tel:${siteConfig.contact.phone}`}
                onClick={() => {
                  setMobileMenuOpen(false);
                  setMobileExpanded(null);
                }}
                className="w-full flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg text-white font-bold text-sm border border-white/30 bg-white/10 hover:bg-white hover:text-brand-teal transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Phone aria-hidden="true" className="w-4 h-4" />
                <span>Direkt anrufen</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
