import { ReactNode } from "react";

type LabelTone = "ink" | "muted" | "onDark" | "brass";

interface LabelProps {
  children: ReactNode;
  tone?: LabelTone;
  /** Draw the short brass dash that precedes the label. */
  dash?: boolean;
  className?: string;
}

const toneStyles: Record<LabelTone, string> = {
  ink: "text-ink",
  muted: "text-ink-muted",
  onDark: "text-cobalt-300",
  brass: "text-brass-600",
};

/**
 * Engraved label: condensed uppercase with wide tracking, optionally led by
 * a short brass dash. Replaces the old pill badge — signage, not chips.
 */
export function Label({
  children,
  tone = "muted",
  dash = false,
  className = "",
}: LabelProps) {
  return (
    <span
      className={`label-engraved inline-flex items-center gap-3 ${toneStyles[tone]} ${className}`}
    >
      {dash && (
        <span
          aria-hidden="true"
          className="inline-block h-px w-6 shrink-0 bg-brass-400"
        />
      )}
      {children}
    </span>
  );
}

export default Label;
