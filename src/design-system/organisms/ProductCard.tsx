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
        "group flex flex-col rounded-lg border border-border/70 bg-surface overflow-hidden transition-all duration-200 hover:border-foreground/30",
        className
      )}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-muted">
        <Link href={href} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={imageAlt || title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-1.5">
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
