"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../utils/cn";
import { toPersianDigits } from "../utils/format";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/**
 * RTL-aware pagination organism with Persian numerals.
 */
export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="صفحه‌بندی"
      className={cn("flex items-center justify-center gap-1.5", className)}
    >
      <button
        type="button"
        aria-label="صفحه قبلی"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            aria-current={isActive ? "page" : undefined}
            onClick={() => onPageChange(page)}
            className={cn(
              "inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-md border px-2.5 text-sm font-medium tabular-nums transition-colors cursor-pointer",
              isActive
                ? "border-foreground bg-primary text-primary-foreground"
                : "border-border bg-surface text-foreground hover:bg-surface-muted"
            )}
          >
            {toPersianDigits(page)}
          </button>
        );
      })}

      <button
        type="button"
        aria-label="صفحه بعدی"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-surface text-foreground hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
    </nav>
  );
}
