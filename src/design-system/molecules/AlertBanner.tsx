import * as React from "react";
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react";
import { cn } from "../utils/cn";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertBannerProps {
  variant?: AlertVariant;
  title?: string;
  description: string;
  onDismiss?: () => void;
  className?: string;
}

const variantStyles: Record<AlertVariant, { wrapper: string; icon: React.ReactNode }> = {
  info: {
    wrapper: "border-border bg-surface-muted text-foreground",
    icon: <Info className="h-4 w-4 text-accent shrink-0" />,
  },
  success: {
    wrapper: "border-success/30 bg-success/10 text-foreground",
    icon: <CheckCircle2 className="h-4 w-4 text-success shrink-0" />,
  },
  warning: {
    wrapper: "border-warning/30 bg-warning/10 text-foreground",
    icon: <AlertTriangle className="h-4 w-4 text-warning shrink-0" />,
  },
  error: {
    wrapper: "border-destructive/30 bg-destructive/10 text-foreground",
    icon: <AlertCircle className="h-4 w-4 text-destructive shrink-0" />,
  },
};

/**
 * Dismissible inline alert banner molecule.
 */
export function AlertBanner({
  variant = "info",
  title,
  description,
  onDismiss,
  className,
}: AlertBannerProps) {
  const style = variantStyles[variant];

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-lg border px-4 py-3 text-xs sm:text-sm",
        style.wrapper,
        className
      )}
    >
      <div className="mt-0.5">{style.icon}</div>
      <div className="flex-1 min-w-0">
        {title && <p className="font-semibold mb-0.5">{title}</p>}
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          aria-label="بستن"
          onClick={onDismiss}
          className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
