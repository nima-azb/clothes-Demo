import * as React from "react";
import { Heading, Text } from "../atoms/Typography";
import { cn } from "../utils/cn";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Centered empty-state molecule for cart, wishlist, search, and filtered lists.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-12 px-6 rounded-lg border border-dashed border-border bg-surface/50",
        className
      )}
    >
      {icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-surface-muted text-muted-foreground">
          {icon}
        </div>
      )}
      <Heading as="h3" size="md" className="mb-1.5">
        {title}
      </Heading>
      {description && (
        <Text variant="muted" className="max-w-sm mb-5">
          {description}
        </Text>
      )}
      {action}
    </div>
  );
}
