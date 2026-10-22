import { ReactNode } from "react";

type PlateTone = "light" | "quiet" | "dark" | "brass";

interface PlateProps {
  children: ReactNode;
  tone?: PlateTone;
  className?: string;
  contentClassName?: string;
  /** Adds the hover response: a hairline that darkens and a 2px lift. */
  interactive?: boolean;
  as?: "div" | "article" | "section" | "li" | "figure";
}

const toneStyles: Record<PlateTone, string> = {
  light:
    "border border-rule bg-porcelain-bright shadow-[0_1px_2px_rgba(10,31,61,0.06)]",
  quiet: "border border-rule bg-transparent",
  dark: "border border-white/12 bg-cobalt-800 text-white",
  brass: "border border-brass-500/45 bg-brass-400/8",
};

/**
 * The identity's only container: a hard-edged plate with a hairline edge.
 * No blur, no glow, no gradient — the world is enamel signage.
 */
export function Plate({
  children,
  tone = "light",
  className = "",
  contentClassName = "",
  interactive = false,
  as: Tag = "div",
}: PlateProps) {
  const interactiveStyles = interactive
    ? "transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-[0_12px_28px_-18px_rgba(10,31,61,0.45)]"
    : "";

  return (
    <Tag className={`relative rounded-[4px] ${toneStyles[tone]} ${interactiveStyles} ${className}`}>
      <div className={`relative ${contentClassName}`}>{children}</div>
    </Tag>
  );
}

export default Plate;
