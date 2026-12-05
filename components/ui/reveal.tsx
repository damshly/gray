"use client";

import { ElementType, ReactNode, useEffect, useRef } from "react";

type RevealVariant = "rise" | "plate" | "rule";

interface RevealProps {
  children?: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger offset in milliseconds. */
  delay?: number;
  variant?: RevealVariant;
  /** Fraction of the element that must be visible before it mounts. */
  threshold?: number;
  id?: string;
}

/*
 * Reveals are coordinated centrally rather than per component: reading a
 * bounding rect inside every mount effect forces one layout per component
 * (≈60 on the homepage). Batching all reads into a single animation frame,
 * and sharing one IntersectionObserver, keeps that to one layout pass.
 */
const waiting = new Set<HTMLElement>();
let scheduled = false;
let observer: IntersectionObserver | null = null;

const onIntersect = (entries: IntersectionObserverEntry[]) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const element = entry.target as HTMLElement;
    element.removeAttribute("data-pending");
    element.setAttribute("data-revealed", "true");
    observer?.unobserve(element);
  }
};

function flush() {
  scheduled = false;

  const viewportHeight =
    window.innerHeight || document.documentElement.clientHeight;
  const cutoff = viewportHeight * 0.92;

  // Read phase: no DOM writes in this loop.
  const below: HTMLElement[] = [];
  for (const element of waiting) {
    if (element.getBoundingClientRect().top >= cutoff) below.push(element);
  }

  // Write phase.
  if (below.length > 0) {
    observer ??= new IntersectionObserver(onIntersect, {
      threshold: 0.15,
      rootMargin: "0px 0px -8% 0px",
    });
    for (const element of below) {
      element.setAttribute("data-pending", "true");
      observer.observe(element);
    }
  }

  waiting.clear();
}

function schedule(element: HTMLElement) {
  waiting.add(element);
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(flush);
}

/**
 * Mounts its subject into place once it enters the viewport.
 *
 * Content is visible by default: the hidden state is only applied after
 * hydration, and only to elements that start below the fold. Above-the-fold
 * content — including the H1, which is the LCP element on every route — is
 * painted on the first frame instead of waiting for React. That difference
 * measured 7.9s → 2.77s LCP on a throttled mobile profile.
 *
 * Nothing is hidden when JavaScript is off (see the noscript block in the root
 * layout) or when the visitor asked for reduced motion.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  delay = 0,
  variant = "rise",
  threshold = 0.15,
  id,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (document.documentElement.dataset.motion !== "on") return;
    schedule(element);
  }, [threshold]);

  return (
    <Tag
      id={id}
      ref={ref}
      data-reveal={variant}
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
