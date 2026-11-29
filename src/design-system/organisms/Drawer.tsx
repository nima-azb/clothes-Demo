"use client";

import * as React from "react";
import { X } from "lucide-react";
import { IconButton } from "../atoms/IconButton";
import { cn } from "../utils/cn";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: "start" | "end";
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

/**
 * RTL-aware slide-over drawer organism (side="end" slides from left in RTL, "start" from right).
 */
export function Drawer({
  open,
  onClose,
  title,
  side = "end",
  children,
  footer,
  className,
}: DrawerProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex"
    >
      <div
        className="fixed inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
      />
      <aside
        className={cn(
          "relative z-10 flex h-full w-full max-w-md flex-col bg-surface text-foreground border-border shadow-2xl",
          side === "end" ? "ms-auto border-s" : "me-auto border-e",
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold">{title}</h2>
          <IconButton label="بستن" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </IconButton>
        </div>

        <div className="flex-1 overflow-y-auto p-5">{children}</div>

        {footer && (
          <div className="border-t border-border bg-surface-muted/40 p-5">
            {footer}
          </div>
        )}
      </aside>
    </div>
  );
}
