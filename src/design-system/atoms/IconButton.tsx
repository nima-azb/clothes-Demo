import * as React from "react";
import { cn } from "../utils/cn";

export type IconButtonVariant = "surface" | "ghost" | "outline" | "primary";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  active?: boolean;
}

const variantClasses: Record<IconButtonVariant, string> = {
  surface: "bg-surface/90 text-foreground border border-border/80 shadow-xs hover:bg-surface",
  ghost: "bg-transparent text-foreground hover:bg-surface-muted",
  outline: "bg-transparent text-foreground border border-border hover:bg-surface-muted",
  primary: "bg-primary text-primary-foreground hover:opacity-90",
};

const sizeClasses: Record<IconButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11",
};

/**
 * Accessible circular icon button for quick actions (wishlist, try-on, close, theme).
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      label,
      variant = "ghost",
      size = "md",
      active = false,
      className,
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        aria-label={label}
        title={label}
        aria-pressed={active || undefined}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer shrink-0",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none disabled:opacity-45",
          variantClasses[variant],
          sizeClasses[size],
          active && "ring-1 ring-accent text-accent",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
