"use client";

import * as React from "react";
import Link from "next/link";
import { Heart, Shirt, ShoppingBag } from "lucide-react";
import { Badge } from "../atoms/Badge";
import { Button } from "../atoms/Button";
import { IconButton } from "../atoms/IconButton";
import { PriceDisplay } from "../molecules/PriceDisplay";
import { RatingBadge } from "../molecules/RatingBadge";
import { cn } from "../utils/cn";

export interface ProductCardProps {
  title: string;
  href: string;
  imageSrc: string;
  imageAlt?: string;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  category?: string;
  isNew?: boolean;
  isSale?: boolean;
  isWishlisted?: boolean;
  onToggleWishlist?: () => void;
  onTryOn?: () => void;
  onAddToCart?: () => void;
  className?: string;
}

/**
 * Reusable storefront ProductCard organism with quick actions (wishlist, virtual try-on, add to cart).
 */
export function ProductCard({
  title,
  href,
  imageSrc,
  imageAlt,
  price,
  compareAtPrice,
  rating,
  category,
  isNew = false,
  isSale = false,
  isWishlisted = false,
  onToggleWishlist,
  onTryOn,
  onAddToCart,
  className,
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-2xl border border-border/80 bg-surface overflow-hidden shadow-[0_2px_10px_rgba(20,20,19,0.03)] dark:shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:shadow-[0_12px_28px_rgba(20,20,19,0.08)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted">
        <Link href={href} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt || title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5 pointer-events-none">
          {isSale && <Badge variant="sale">تخفیف ویژه</Badge>}
          {isNew && <Badge variant="new">جدید</Badge>}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 end-3 flex flex-col gap-2">
          {onToggleWishlist && (
            <IconButton
              variant="surface"
              size="sm"
              label={isWishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
              active={isWishlisted}
              onClick={onToggleWishlist}
            >
              <Heart
                className={cn(
                  "h-4 w-4 transition-colors",
                  isWishlisted ? "fill-sale text-sale" : "text-foreground"
                )}
              />
            </IconButton>
          )}
          {onTryOn && (
            <IconButton
              variant="surface"
              size="sm"
              label="پرو مجازی روی مدل"
              onClick={onTryOn}
            >
              <Shirt className="h-4 w-4" />
            </IconButton>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            {category && (
              <span className="text-[11px] font-medium text-muted-foreground truncate">
                {category}
              </span>
            )}
            {typeof rating === "number" && <RatingBadge rating={rating} />}
          </div>
          <Link
            href={href}
            className="text-sm font-semibold text-foreground line-clamp-1 hover:text-accent transition-colors"
          >
            {title}
          </Link>
          <PriceDisplay price={price} compareAtPrice={compareAtPrice} size="sm" />
        </div>

        {onAddToCart && (
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            onClick={onAddToCart}
            className="mt-1"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            افزودن به سبد
          </Button>
        )}
      </div>
    </article>
  );
}
