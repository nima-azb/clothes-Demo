import * as React from "react";
import { cn } from "../utils/cn";

export type BadgeVariant = "default" | "sale" | "new" | "outline" | "muted" | "accent";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground",
  sale: "bg-sale text-sale-foreground",
  new: "bg-foreground text-background",
  accent: "bg-accent text-accent-foreground",
  outline: "border border-border text-foreground bg-transparent",
  muted: "bg-surface-muted text-muted-foreground",
};

/**
 * Compact status/tag pill for product labels (Sale, New, Category, etc.).
 */
export function Badge({
  variant = "default",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide leading-tight",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
