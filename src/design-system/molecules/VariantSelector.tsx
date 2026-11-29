"use client";

import * as React from "react";
import { Swatch } from "../atoms/Swatch";
import { cn } from "../utils/cn";

export interface VariantOption {
  value: string;
  label: string;
  colorHex?: string;
  disabled?: boolean;
}

export interface VariantSelectorProps {
  label: string;
  type: "size" | "color";
  options: VariantOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  className?: string;
}

/**
 * Product variant selector supporting size pills and color swatches.
 */
export function VariantSelector({
  label,
  type,
  options,
  selectedValue,
  onSelect,
  className,
}: VariantSelectorProps) {
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <span className="font-medium text-foreground">{label}</span>
        {selectedOption && (
          <span className="text-muted-foreground">{selectedOption.label}</span>
        )}
      </div>

      {type === "color" ? (
        <div className="flex flex-wrap items-center gap-2.5">
          {options.map((opt) => (
            <Swatch
              key={opt.value}
              colorHex={opt.colorHex || "#000000"}
              label={opt.label}
              selected={opt.value === selectedValue}
              disabled={opt.disabled}
              onClick={() => onSelect(opt.value)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const isSelected = opt.value === selectedValue;
            return (
              <button
                key={opt.value}
                type="button"
                disabled={opt.disabled}
                aria-pressed={isSelected}
                onClick={() => onSelect(opt.value)}
                className={cn(
                  "min-w-[2.75rem] h-10 px-3 rounded-md border text-xs sm:text-sm font-medium transition-all cursor-pointer",
                  "disabled:opacity-40 disabled:line-through disabled:pointer-events-none",
                  isSelected
                    ? "border-foreground bg-primary text-primary-foreground"
                    : "border-border bg-surface text-foreground hover:border-foreground/50"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
