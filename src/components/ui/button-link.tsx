import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({ href, children, variant = "primary", className = "", ariaLabel }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  ariaLabel?: string;
}) {
  return <Link href={href} aria-label={ariaLabel} className={`button-link button-link--${variant} ${className}`}>{children}</Link>;
}
