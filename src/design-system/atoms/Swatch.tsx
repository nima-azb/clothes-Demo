import * as React from "react";
import { cn } from "../utils/cn";

export interface SwatchProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  colorHex: string;
  label: string;
  selected?: boolean;
  size?: "sm" | "md";
}

/**
 * Color swatch selector atom for garment variants.
 */
export function Swatch({
  colorHex,
  label,
  selected = false,
  size = "md",
  className,
  type = "button",
  ...props
}: SwatchProps) {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      aria-pressed={selected}
      className={cn(
        "rounded-full border border-border transition-transform duration-150 cursor-pointer shrink-0",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        size === "sm" ? "h-5 w-5" : "h-7 w-7",
        selected && "ring-2 ring-foreground ring-offset-2 ring-offset-background scale-105",
        className
      )}
      style={{ backgroundColor: colorHex }}
      {...props}
    />
  );
}
