'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { NavSubGroup } from '@/types';

interface NavDropdownProps {
  id: string;
  labelledBy: string;
  groups: NavSubGroup[];
  isOpen: boolean;
  onClose: () => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
}

export function NavDropdown({
  id,
  labelledBy,
  groups,
  isOpen,
  onClose,
  containerRef,
}: NavDropdownProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        onClose();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [containerRef, isOpen, onClose]);

  useEffect(() => {
    if (isOpen && document.activeElement?.id === labelledBy) {
      panelRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    }
  }, [isOpen, labelledBy]);

  if (!isOpen) return null;

  return (
    <div
      ref={panelRef}
      id={id}
      aria-labelledby={labelledBy}
      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[min(92vw,820px)] max-h-[min(75vh,680px)] overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200"
    >
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-brand-ink shadow-xl shadow-black/20">
        <div className="h-0.5 bg-white/40" aria-hidden="true" />

        <div className="px-5 sm:px-6 pt-5 pb-3 border-b border-white/15">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/80">
            Unsere Leistungen
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 p-2">
          {groups.map((group) => (
            <div key={group.title} className="flex min-w-0 flex-col gap-0.5 p-2 sm:p-3">
              <Link
                href={group.items[0]?.href ?? '/leistungen'}
                onClick={onClose}
                className="group/head flex items-start justify-between gap-2 px-3 py-2.5 rounded-lg text-sm font-bold leading-snug text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors mb-1"
              >
                <span>{group.title}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-3.5 h-3.5 mt-0.5 text-white/60 group-hover/head:text-white shrink-0 transition-colors"
                />
              </Link>

              {group.items.slice(1).map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className="group/item flex items-start gap-2.5 px-3 py-2 rounded-lg hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
                >
                  <ChevronRight
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-white/50 group-hover/item:text-white mt-0.5 shrink-0 transition-colors"
                  />
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm font-semibold leading-snug text-white group-hover/item:text-white">
                      {item.name}
                    </span>
                    {item.description && (
                      <span className="line-clamp-2 text-xs leading-relaxed text-white/75">
                        {item.description}
                      </span>
                    )}
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="border-t border-white/15 px-5 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <span className="text-xs text-white/75 font-medium">
            Professionelle Reinigung in Rottweil &amp; Umgebung
          </span>
          <Link
            href="/leistungen"
            onClick={onClose}
            className="group/all inline-flex w-fit items-center gap-1.5 rounded-md text-sm font-bold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Alle Leistungen</span>
            <ArrowRight
              aria-hidden="true"
              className="w-3.5 h-3.5 group-hover/all:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NavDropdown;
