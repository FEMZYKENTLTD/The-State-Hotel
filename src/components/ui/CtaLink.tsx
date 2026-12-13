import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export type CtaVariant = "primary" | "ghost" | "light" | "on-dark";

type CtaLinkProps = {
  href: string;
  children: ReactNode;
  variant?: CtaVariant;
  size?: "md" | "sm";
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  showArrow?: boolean;
};

export function CtaLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  target,
  rel,
  ariaLabel,
  showArrow = true,
}: CtaLinkProps) {
  const external = target === "_blank";
  return (
    <a
      className={`btn btn--${variant}${size === "sm" ? " btn--sm" : ""} ${className}`}
      href={href}
      target={target}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
      aria-label={ariaLabel}
    >
      {children}
      {showArrow ? (
        <ArrowUpRight className="btn__arrow btn__icon" aria-hidden="true" />
      ) : null}
    </a>
  );
}
