import React, { ReactNode } from "react";
import Badge from "./badge";
import Reveal from "./reveal";
import Rule from "./rule";

interface SectionHeaderProps {
  badgeText?: string;
  badgeNode?: ReactNode;
  title: string | ReactNode;
  description?: string | ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "none";
}

export function SectionHeader({
  badgeText,
  badgeNode,
  title,
  description,
  align = "left",
  className = "",
  maxWidth = "3xl",
}: SectionHeaderProps) {
  const alignStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  const maxWidthStyles = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    "2xl": "max-w-2xl",
    "3xl": "max-w-3xl",
    none: "max-w-none",
  };

  return (
    <div
      className={`flex flex-col ${alignStyles[align]} ${maxWidthStyles[maxWidth]} ${className}`}
    >
      {badgeText && (
        <Reveal as="div" className="mb-4">
          <Badge variant="glass" size="md">
            {badgeText}
          </Badge>
        </Reveal>
      )}
      {badgeNode && <Reveal as="div" className="mb-4">{badgeNode}</Reveal>}

      <Rule
        tone="strong"
        width={align === "center" ? "w-20 mx-auto" : "w-16"}
        delay={80}
        className="mb-6"
      />

      <Reveal
        as="h2"
        delay={120}
        className="text-3xl font-black tracking-tight leading-[1.08] text-white sm:text-4xl lg:text-[3.25rem]"
      >
        {title}
      </Reveal>

      {description && (
        <Reveal as="p" delay={200}>
          <span className="mt-5 block text-base leading-relaxed text-white/90 sm:text-lg">
            {description}
          </span>
        </Reveal>
      )}
    </div>
  );
}

export default SectionHeader;
