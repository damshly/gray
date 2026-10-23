import Reveal from "./reveal";

type RuleTone = "soft" | "strong" | "ink";

interface RuleProps {
  tone?: RuleTone;
  className?: string;
  delay?: number;
  /** Visible width fraction, e.g. "w-1/3" for a short hairline. */
  width?: string;
  thickness?: string;
}

const toneStyles: Record<RuleTone, string> = {
  soft: "bg-white/20",
  strong: "bg-white/40",
  ink: "bg-brand-ink/60",
};

/**
 * A hairline that draws itself from the left when its block mounts.
 * On the teal field the hairline is what separates one level of depth from
 * the next, so it carries more weight here than it did before.
 */
export function Rule({
  tone = "soft",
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
