import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ButtonVariant =
  | "solid"
  | "brass"
  | "outline"
  | "outline-dark"
  | "link"
  | "link-dark";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  withArrow?: boolean;
  icon?: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  solid:
    "bg-cobalt-700 text-white border border-cobalt-700 hover:bg-cobalt-600 hover:border-cobalt-600",
  brass:
    "bg-brass-400 text-cobalt-950 border border-brass-400 hover:bg-brass-300 hover:border-brass-300",
  outline:
    "border border-ink/25 text-ink hover:bg-ink hover:text-porcelain hover:border-ink",
  "outline-dark":
    "border border-white/40 text-white hover:bg-white hover:text-cobalt-900 hover:border-white",
  link:
    "p-0 border-0 bg-transparent text-ink hover:text-brass-600",
  "link-dark": "p-0 border-0 bg-transparent text-white hover:text-brass-300",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-2",
  md: "px-5 py-2.5 text-sm gap-2.5",
  lg: "px-6 py-3.5 text-sm sm:text-base gap-2.5",
};

const isLink = (variant: ButtonVariant) =>
  variant === "link" || variant === "link-dark";

/**
 * The identity's action vocabulary. Solid cobalt carries the primary action,
 * brass is the secondary emphasis, outlines are tertiary, and the link
 * variants are inline engraved actions.
 */
export function Button({
  children,
  href,
  onClick,
  variant = "solid",
  size = "md",
  withArrow = false,
  icon,
  className = "",
  type = "button",
  target,
  rel,
  "aria-label": ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "group inline-flex items-center justify-center font-semibold tracking-[0.01em] transition-colors duration-300 cursor-pointer rounded-[3px]";

  const combinedClasses = isLink(variant)
    ? `${baseStyles} label-engraved ${variantStyles[variant]} ${className}`
    : `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {icon && <span className="shrink-0">{icon}</span>}
      <span className={isLink(variant) ? "relative" : undefined}>
        {children}
        {isLink(variant) && (
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-100 bg-current transition-transform duration-300 group-hover:scale-x-0"
          />
        )}
      </span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    if (href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          onClick={onClick}
          className={combinedClasses}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }
    return (
      <Link
        href={href}
        onClick={onClick}
        className={combinedClasses}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}

export default Button;
