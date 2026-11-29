import * as React from "react";
import { Badge } from "../atoms/Badge";
import { cn } from "../utils/cn";
import { calcDiscountPercent, formatToman, toPersianDigits } from "../utils/format";

export interface PriceDisplayProps {
  price: number;
  compareAtPrice?: number;
  showDiscountBadge?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses: Record<NonNullable<PriceDisplayProps["size"]>, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
};

/**
 * Displays formatted Toman price, optional compare-at strikethrough price, and discount % badge.
 */
export function PriceDisplay({
  price,
  compareAtPrice,
  showDiscountBadge = false,
  size = "md",
  className,
}: PriceDisplayProps) {
  const discount = calcDiscountPercent(price, compareAtPrice);

  return (
    <div className={cn("inline-flex flex-wrap items-center gap-2", className)}>
      <span className={cn("font-semibold tabular-nums text-foreground", sizeClasses[size])}>
        {formatToman(price)}
      </span>
      {compareAtPrice && compareAtPrice > price && (
        <span className="text-xs sm:text-sm text-muted-foreground line-through tabular-nums">
          {formatToman(compareAtPrice)}
        </span>
      )}
      {showDiscountBadge && discount !== null && (
        <Badge variant="sale">{toPersianDigits(discount)}٪ تخفیف</Badge>
      )}
    </div>
  );
}
