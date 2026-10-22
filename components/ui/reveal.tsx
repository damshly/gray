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

/**
 * Mounts its subject into place once, when it enters the viewport.
 *
 * The hidden state lives in CSS and is scoped to `html[data-motion="on"]`,
 * which an inline script only sets when the visitor has not requested reduced
 * motion. With JavaScript disabled, or with reduced motion, nothing is ever
 * hidden and this component simply renders its children.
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

    if (document.documentElement.dataset.motion !== "on") {
      element.setAttribute("data-revealed", "true");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.setAttribute("data-revealed", "true");
            observer.disconnect();
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      id={id}
      ref={ref}
      data-reveal={variant}
      data-revealed="false"
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={className}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
