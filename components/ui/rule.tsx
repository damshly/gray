import { ReactNode } from "react";
import Reveal from "./reveal";

type RuleTone = "light" | "dark" | "brass" | "ink";

interface RuleProps {
  tone?: RuleTone;
  className?: string;
  delay?: number;
  /** Visible width fraction, e.g. "w-1/3" for a short keyline. */
  width?: string;
  thickness?: string;
}

const toneStyles: Record<RuleTone, string> = {
  light: "bg-rule",
  dark: "bg-white/20",
  brass: "bg-brass-400",
  ink: "bg-ink/20",
};

/**
 * A hairline that draws itself from the left when its block mounts.
 * Brass rules are the identity's signature mark; light rules separate.
 */
export function Rule({
  tone = "light",
  className = "",
  delay = 0,
  width = "w-full",
  thickness = "h-px",
}: RuleProps) {
  return (
    <Reveal
      as="span"
      variant="rule"
      delay={delay}
      className={`block ${thickness} ${width} ${toneStyles[tone]} ${className}`}
    />
  );
}

export default Rule;
