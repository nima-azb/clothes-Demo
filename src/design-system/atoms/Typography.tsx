import * as React from "react";
import { cn } from "../utils/cn";

export type HeadingLevel = "h1" | "h2" | "h3" | "h4";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel;
  size?: "display" | "xl" | "lg" | "md" | "sm";
}

const headingSizeClasses: Record<NonNullable<HeadingProps["size"]>, string> = {
  display: "text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.2]",
  xl: "text-2xl sm:text-4xl font-bold tracking-tight leading-[1.25]",
  lg: "text-xl sm:text-2xl font-semibold leading-[1.35]",
  md: "text-lg font-semibold leading-[1.4]",
  sm: "text-base font-semibold leading-[1.4]",
};

/**
 * Editorial heading atom supporting semantic levels (h1-h4) decoupled from visual scale.
 */
export function Heading({
  as: Tag = "h2",
  size = "lg",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Tag className={cn("text-foreground", headingSizeClasses[size], className)} {...props}>
      {children}
    </Tag>
  );
}

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: "body" | "muted" | "caption";
  as?: "p" | "span" | "div";
}

const textVariantClasses: Record<NonNullable<TextProps["variant"]>, string> = {
  body: "text-sm sm:text-base text-foreground leading-relaxed",
  muted: "text-sm text-muted-foreground leading-relaxed",
  caption: "text-xs text-muted-foreground leading-normal",
};

/**
 * Body & caption text atom.
 */
export function Text({
  as: Tag = "p",
  variant = "body",
  className,
  children,
  ...props
}: TextProps) {
  return (
    <Tag className={cn(textVariantClasses[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

export type EyebrowProps = React.HTMLAttributes<HTMLSpanElement>;

/**
 * Editorial kicker label displayed above section titles.
 */
export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <span
      className={cn(
        "inline-block text-xs font-semibold tracking-wider text-accent",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
