import React, { ReactNode } from "react";
import ShineEffect from "./shine-effect";
import SparkleIcon from "./sparkle-icon";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  withShine?: boolean;
  withSparkle?: boolean;
  hoverTranslate?: boolean;
  variant?: "frosted" | "translucent" | "subtle";
  rounded?: "2xl" | "3xl" | "full";
  onClick?: () => void;
}

export function GlassCard({
  children,
  className = "",
  contentClassName = "",
  withShine = true,
  withSparkle = true,
  hoverTranslate = true,
  variant = "frosted",
  rounded = "3xl",
  onClick,
}: GlassCardProps) {
  const roundedStyles = {
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  };

  /*
    Smoked glass: the panel is ink-tinted so it sits visibly in front of the
    teal field and carries body copy at 7:1 instead of 3.9:1. The hairline
    does the rest.
  */
  const variantStyles = {
    frosted:
      "border border-white/25 bg-brand-ink/35 backdrop-blur-md shadow-2xl hover:bg-brand-ink/45 hover:border-white/45",
    translucent:
      "border border-white/20 bg-brand-ink/25 backdrop-blur-sm shadow-xl hover:bg-brand-ink/35 hover:border-white/35",
    subtle:
      "border border-white/15 bg-brand-ink/15 backdrop-blur-sm shadow-md hover:bg-brand-ink/25 hover:border-white/25",
  };

  const hoverEffects = hoverTranslate
    ? "transition-all duration-700 hover:-translate-y-1.5"
    : "transition-all duration-700";

  return (
    <div
      onClick={onClick}
      className={`relative group ${roundedStyles[rounded]} ${variantStyles[variant]} ${hoverEffects} overflow-hidden ${className}`}
    >
      {withShine && <ShineEffect />}
      {withSparkle && <SparkleIcon position="top-right" />}
      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </div>
  );
}

export default GlassCard;
