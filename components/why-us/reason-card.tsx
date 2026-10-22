import React from "react";
import { ReasonItem } from "@/types";
import { Label, Reveal } from "@/components/ui";

interface ReasonCardProps {
  reason: ReasonItem;
}

export function ReasonCard({ reason }: ReasonCardProps) {
  const IconComponent = reason.icon;

  return (
    <Reveal as="article" className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-rule bg-porcelain-bright text-cobalt-700">
          <IconComponent className="h-5 w-5" aria-hidden="true" />
        </span>
        <Label tone="muted">{reason.tag}</Label>
      </div>

      <h3 className="type-title text-xl sm:text-2xl text-ink">{reason.title}</h3>

      <p className="text-sm leading-relaxed text-ink-soft sm:text-base">
        {reason.description}
      </p>
    </Reveal>
  );
}

export default ReasonCard;
