import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "../utils/cn";
import { toPersianDigits } from "../utils/format";

export interface RatingBadgeProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

/**
 * Compact star rating indicator with Persian numerals.
 */
export function RatingBadge({ rating, reviewCount, className }: RatingBadgeProps) {
  return (
    <div className={cn("inline-flex items-center gap-1 text-xs text-muted-foreground", className)}>
      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400 shrink-0" />
      <span className="font-medium text-foreground tabular-nums">
        {toPersianDigits(rating.toFixed(1))}
      </span>
      {typeof reviewCount === "number" && (
        <span className="tabular-nums">({toPersianDigits(reviewCount)} نظر)</span>
      )}
    </div>
  );
}
