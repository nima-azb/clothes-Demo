import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "../utils/cn";
import { toPersianDigits } from "../utils/format";

export interface CategoryCardProps {
  title: string;
  href: string;
  imageSrc: string;
  productCount?: number;
  layout?: "grid" | "list";
  className?: string;
}

/**
 * Category card organism supporting both editorial grid tiles and horizontal list rows.
 */
export function CategoryCard({
  title,
  href,
  imageSrc,
  productCount,
  layout = "grid",
  className,
}: CategoryCardProps) {
  if (layout === "list") {
    return (
      <Link
        href={href}
        className={cn(
          "group flex items-center justify-between gap-4 rounded-lg border border-border bg-surface p-3 transition-colors hover:border-foreground/40",
          className
        )}
      >
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-16 w-16 rounded-md overflow-hidden bg-surface-muted shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc}
              alt={title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold text-foreground truncate">
              {title}
            </h3>
            {typeof productCount === "number" && (
              <p className="text-xs text-muted-foreground mt-0.5 tabular-nums">
                {toPersianDigits(productCount)} محصول
              </p>
            )}
          </div>
        </div>
        <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-foreground group-hover:-translate-x-1 transition-all shrink-0" />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className={cn(
        "group relative block aspect-[4/5] rounded-lg overflow-hidden border border-border/60 bg-surface-muted",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between gap-2 text-white">
        <div>
          <h3 className="text-sm sm:text-base font-semibold">{title}</h3>
          {typeof productCount === "number" && (
            <p className="text-xs text-white/75 tabular-nums mt-0.5">
              {toPersianDigits(productCount)} محصول
            </p>
          )}
        </div>
        <ArrowLeft className="h-4 w-4 opacity-80 group-hover:-translate-x-1 transition-transform shrink-0" />
      </div>
    </Link>
  );
}
