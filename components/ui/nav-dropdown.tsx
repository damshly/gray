"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { NavSubGroup } from "@/types";

interface NavDropdownProps {
  groups: NavSubGroup[];
  isOpen: boolean;
  onClose: () => void;
}

/**
 * The services panel: a hairline-framed plate on the porcelain ground,
 * ruled into three columns the way a printed schedule is ruled.
 */
export function NavDropdown({ groups, isOpen, onClose }: NavDropdownProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onClose();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      ref={ref}
      className="absolute left-1/2 top-full z-50 mt-4 w-[min(92vw,860px)] -translate-x-1/2"
    >
      <div className="overflow-hidden rounded-[4px] border border-rule bg-porcelain-bright shadow-[0_24px_60px_-30px_rgba(10,31,61,0.55)]">
        <div className="h-px w-full bg-brass-400" aria-hidden="true" />

        <div className="flex items-baseline justify-between gap-4 border-b border-rule px-6 py-4">
          <p className="label-engraved text-ink-muted">Unsere Leistungen</p>
          <p className="text-xs font-medium text-ink-muted">
            Rottweil und Umgebung
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-rule sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-1 p-4">
              <Link
                href={group.items[0]?.href ?? "#"}
                onClick={onClose}
                className="group/head flex items-center justify-between gap-3 border-b border-rule pb-3 text-sm font-semibold text-ink transition-colors hover:text-cobalt-700"
              >
                <span>{group.title}</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-ink-muted transition-transform duration-300 group-hover/head:translate-x-0.5 group-hover/head:text-cobalt-700"
                  aria-hidden="true"
                />
              </Link>

              {group.items.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group/item flex items-start gap-2 px-1 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-cobalt-700"
                >
                  <ChevronRight
                    className="mt-1 h-3 w-3 shrink-0 text-brass-500 transition-transform duration-300 group-hover/item:translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span className="flex flex-col gap-0.5">
                    <span>{item.name}</span>
                    {item.description && (
                      <span className="text-xs leading-relaxed text-ink-muted">
                        {item.description}
                      </span>
                    )}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-rule bg-porcelain px-6 py-3">
          <span className="text-xs font-medium text-ink-muted">
            Professionelle Reinigung in Rottweil &amp; Umgebung
          </span>
          <Link
            href="/leistungen"
            onClick={onClose}
            className="label-engraved inline-flex items-center gap-1.5 text-cobalt-700"
          >
            Alle Leistungen
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NavDropdown;
