"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "../utils/cn";
import { toPersianDigits } from "../utils/format";

export interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

/**
 * Quantity increment/decrement stepper molecule with bounded range.
 */
export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
  className,
}: QuantityStepperProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div
      className={cn(
        "inline-flex items-center border border-border rounded-md bg-surface",
        size === "sm" ? "h-8" : "h-10",
        className
      )}
    >
      <button
        type="button"
        aria-label="کاهش تعداد"
        disabled={!canDecrement}
        onClick={() => canDecrement && onChange(value - 1)}
        className="h-full px-2.5 text-foreground hover:bg-surface-muted disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span
        className={cn(
          "min-w-[2.25rem] text-center font-medium tabular-nums select-none",
          size === "sm" ? "text-xs" : "text-sm"
        )}
      >
        {toPersianDigits(value)}
      </span>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={!canIncrement}
        onClick={() => canIncrement && onChange(value + 1)}
        className="h-full px-2.5 text-foreground hover:bg-surface-muted disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
