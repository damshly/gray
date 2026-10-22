import { ReactNode } from "react";
import Label from "./label";
import Reveal from "./reveal";

type SectionHeaderTone = "light" | "dark";

interface SectionHeaderProps {
  label?: string;
  title: string | ReactNode;
  description?: string | ReactNode;
  align?: "left" | "center";
  tone?: SectionHeaderTone;
  className?: string;
  /** Measured cap of the block: the label, the rule and the headline stack. */
  showRule?: boolean;
}

const toneStyles: Record<SectionHeaderTone, { label: string; title: string; body: string }> = {
  light: {
    label: "muted",
    title: "text-ink",
    body: "text-ink-soft",
  },
  dark: {
    label: "onDark",
    title: "text-white",
    body: "text-cobalt-100",
  },
};

/**
 * The recurring block opener: engraved label, a hairline, then the headline.
 * No pill, no glass — the block states its name the way a plate does.
 */
export function SectionHeader({
  label,
  title,
  description,
  align = "left",
  tone = "light",
  className = "",
  showRule = true,
}: SectionHeaderProps) {
  const styles = toneStyles[tone];
  const centered = align === "center";

  return (
    <div
      className={`flex flex-col ${centered ? "items-center text-center" : "items-start"} ${className}`}
    >
      {label && (
        <Reveal as="div" className="mb-5">
          <Label tone={styles.label as "muted" | "onDark"} dash={!centered}>
            {label}
          </Label>
        </Reveal>
      )}

      {showRule && (
        <Reveal
          as="span"
          variant="rule"
          delay={80}
          className={`mb-6 block h-px w-16 bg-brass-400 ${centered ? "mx-auto" : ""}`}
        />
      )}

      <Reveal as="h2" delay={120} className="type-headline max-w-3xl text-[clamp(1.9rem,3.4vw,3rem)]">
        <span className={styles.title}>{title}</span>
      </Reveal>

      {description && (
        <Reveal
          as="p"
          delay={200}
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${styles.body}`}
        >
          {description}
        </Reveal>
      )}
    </div>
  );
}

export default SectionHeader;
