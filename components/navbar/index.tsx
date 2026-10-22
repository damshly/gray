"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { mainNavLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { NavDropdown } from "@/components/ui/nav-dropdown";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 24);

      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min(scrollTop / height, 1) : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeDropdown = useCallback(() => setOpenDropdown(null), []);

  const toggleDropdown = (name: string) => {
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const linkTone = isScrolled
    ? "text-ink hover:text-cobalt-700 after:bg-cobalt-700"
    : "text-white hover:text-brass-300 after:bg-brass-400";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        isScrolled
          ? "border-b border-rule bg-porcelain/95 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 sm:px-12 lg:px-20">
        <Link
          href="/"
          className="group flex shrink-0 items-center"
          aria-label={`${siteConfig.name} – zur Startseite`}
        >
          <Image
            src={isScrolled ? "/logo2.png" : "/logo.png"}
            alt={siteConfig.name}
            width={160}
            height={50}
            priority
            className="h-9 w-auto object-contain transition-opacity duration-300 sm:h-10"
          />
        </Link>

        {/* ── Desktop navigation ── */}
        <nav className="hidden items-center gap-8 md:flex lg:gap-10">
          {mainNavLinks.map((link) => {
            const hasDropdown = !!link.dropdown?.length;
            const isOpen = openDropdown === link.name;

            return (
              <div key={link.name} className="relative">
                {hasDropdown ? (
                  <button
                    type="button"
                    onClick={() => toggleDropdown(link.name)}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={`label-engraved relative inline-flex cursor-pointer items-center gap-1.5 transition-colors duration-300 ${linkTone}`}
                  >
                    <span>{link.name}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className={`label-engraved relative inline-flex py-1 transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${linkTone}`}
                  >
                    {link.name}
                  </Link>
                )}

                {hasDropdown && link.dropdown && (
                  <NavDropdown
                    groups={link.dropdown}
                    isOpen={isOpen}
                    onClose={closeDropdown}
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* ── Primary action ── */}
        <div className="hidden items-center md:flex">
          <Link
            href="/kontakt"
            className={`label-engraved inline-flex items-center gap-2 rounded-[3px] border px-4 py-2.5 transition-colors duration-300 ${
              isScrolled
                ? "border-cobalt-700 bg-cobalt-700 text-white hover:border-cobalt-600 hover:bg-cobalt-600"
                : "border-brass-400 bg-brass-400 text-cobalt-950 hover:border-brass-300 hover:bg-brass-300"
            }`}
          >
            Anfrage stellen
          </Link>
        </div>

        {/* ── Mobile toggle ── */}
        <div className="flex items-center md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Menü schließen" : "Menü öffnen"}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-[3px] border transition-colors duration-300 ${
              isScrolled
                ? "border-ink/20 text-ink"
                : "border-white/30 text-white"
            }`}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll scale: a brass measure of how far down the sign you are. */}
      <div
        aria-hidden="true"
        className="h-px w-full origin-left bg-brass-400 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* ── Mobile navigation ── */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="on-dark fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-white/10 bg-cobalt-950 px-6 pb-10 pt-6 md:hidden"
        >
          <nav aria-label="Hauptnavigation" className="flex flex-col">
            {mainNavLinks.map((link) => {
              const hasDropdown = !!link.dropdown?.length;
              const isExpanded = mobileExpanded === link.name;

              return (
                <div key={link.name} className="border-b border-white/10">
                  {hasDropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded((prev) =>
                            prev === link.name ? null : link.name
                          )
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-white"
                      >
                        <span>{link.name}</span>
                        <ChevronRight
                          className={`h-4 w-4 text-brass-400 transition-transform duration-300 ${
                            isExpanded ? "rotate-90" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && link.dropdown && (
                        <div className="flex flex-col gap-4 pb-5">
                          {link.dropdown.map((group) => (
                            <div key={group.title}>
                              <p className="label-engraved text-cobalt-300">
                                {group.title}
                              </p>
                              <div className="mt-2 flex flex-col">
                                {group.items.map((item) => (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => {
                                      setMobileMenuOpen(false);
                                      setMobileExpanded(null);
                                    }}
                                    className="flex items-center gap-2 py-2 text-sm font-medium text-white/85"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-px w-3 bg-brass-400"
                                    />
                                    {item.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-4 text-lg font-semibold text-white"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              );
            })}

            <div className="pt-6">
              <Link
                href="/kontakt"
                onClick={() => setMobileMenuOpen(false)}
                className="label-engraved flex w-full items-center justify-center gap-2 rounded-[3px] border border-brass-400 bg-brass-400 px-5 py-3.5 text-cobalt-950"
              >
                Anfrage stellen
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
