import React from "react";
import { StatItem } from "@/types";
import { Reveal } from "@/components/ui";

interface StatsBannerProps {
  stats: StatItem[];
  className?: string;
}

export function StatsBanner({ stats, className = "" }: StatsBannerProps) {
  return (
    <div className={`mt-16 sm:mt-20 ${className}`}>
      <Reveal
        as="div"
        className="grid grid-cols-2 divide-y divide-rule border-t border-rule md:grid-cols-4 md:divide-x md:divide-y-0"
      >
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`px-4 py-8 text-center ${idx > 0 ? "md:pl-8" : ""}`}
          >
            <div className="type-display tnum text-3xl font-bold text-ink sm:text-4xl lg:text-5xl">
              {stat.value}
            </div>
            <div className="label-engraved mt-3 text-ink-muted">{stat.label}</div>
          </div>
        ))}
      </Reveal>
    </div>
  );
}

export default StatsBanner;
