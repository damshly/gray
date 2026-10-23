import { IconContentItem } from "@/types";
import { GlassCard } from "@/components/ui";

interface ValueCardProps {
  value: IconContentItem;
}

export function ValueCard({ value }: ValueCardProps) {
  const Icon = value.icon;

  return (
    <GlassCard
      className="h-full p-7 sm:p-8"
      contentClassName="flex flex-1 flex-col gap-5"
    >
      <div>
        <div className="inline-flex rounded-2xl border border-white/20 bg-brand-ink/60 p-3.5 text-white transition-colors duration-500 group-hover:bg-white group-hover:text-brand-teal">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
      </div>

      <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        {value.title}
      </h3>

      <p className="text-sm font-medium leading-relaxed text-white/90">
        {value.description}
      </p>
    </GlassCard>
  );
}

export default ValueCard;
