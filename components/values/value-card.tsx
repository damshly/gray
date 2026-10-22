import { IconContentItem } from "@/types";
import { Reveal, Rule } from "@/components/ui";

interface ValueCardProps {
  value: IconContentItem;
  /** Stagger offset in milliseconds. */
  delay?: number;
}

/**
 * One ruled column of the values matrix: a brass hairline, a title and its
 * paragraph. No plate, no fill — the hairline grid does the work.
 */
export function ValueCard({ value, delay = 0 }: ValueCardProps) {
  return (
    <li className="bg-porcelain px-6 py-8 sm:px-8 sm:py-10">
      <Reveal as="div" delay={delay}>
        <Rule tone="brass" width="w-10" />

        <h3 className="type-title mt-5 text-xl text-ink sm:text-2xl">{value.title}</h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
          {value.description}
        </p>
      </Reveal>
    </li>
  );
}

export default ValueCard;
