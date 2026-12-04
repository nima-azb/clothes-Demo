"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";

/**
 * 8. Shirts & Blouses ("شومیز") Carousel
 * Structured horizontal strip with underlined section title, divider-separated cards,
 * floating side arrows, and discount/price footer in the site palette.
 */
export function ShirtsCarouselSection() {
  const shirts = React.useMemo(() => {
    const primary = PRODUCTS.filter((p) => p.categorySlug === "shirts");
    const extras = PRODUCTS.filter(
      (p) => p.categorySlug !== "shirts" && p.categorySlug !== "shoes-sneakers",
    );
    return [...primary, ...extras].slice(0, 8);
  }, []);

  const trackRef = React.useRef<HTMLDivElement | null>(null);

  const scrollStep = (direction: "next" | "prev") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth : 240;
    el.scrollBy({ left: direction === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border px-5 pt-4">
          <h2 className="border-b-2 border-accent pb-3 text-base sm:text-lg font-bold text-foreground">
            شومیز
          </h2>

          <Link
            href="/shop?category=shirts"
            className="inline-flex items-center gap-1 pb-3 text-xs sm:text-sm font-semibold text-accent hover:opacity-80 transition-opacity"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>

        {/* Carousel Track + Floating Edge Arrows */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollStep("prev")}
            aria-label="قبلی"
            className="flex absolute top-1/2 -translate-y-1/2 start-3 z-10 h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-foreground border border-border shadow-md transition-transform hover:scale-105"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollStep("next")}
            aria-label="بعدی"
            className="flex absolute top-1/2 -translate-y-1/2 end-3 z-10 h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-foreground border border-border shadow-md transition-transform hover:scale-105"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div
            ref={trackRef}
            className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory divide-x divide-x-reverse divide-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {shirts.map((product) => {
              const discountPercent =
                product.compareAtPrice && product.compareAtPrice > product.price
                  ? Math.round(
                      ((product.compareAtPrice - product.price) /
                        product.compareAtPrice) *
                        100,
                    )
                  : null;

              return (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="group snap-start shrink-0 w-[62%] sm:w-[34%] md:w-[25%] lg:w-[20%] p-4 flex flex-col justify-between transition-colors hover:bg-surface-muted/40"
                >
                  <div>
                    <div className="h-5 mb-2 flex items-center">
                      {product.isSale ? (
                        <span className="text-[11px] font-bold text-sale">
                          فروش ویژه
                        </span>
                      ) : product.isNew ? (
                        <span className="text-[11px] font-semibold text-accent">
                          جدید
                        </span>
                      ) : null}
                    </div>

                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-muted mb-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-2 min-h-[2.4rem] leading-snug">
                      {product.title}
                    </h3>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    <div className="flex items-center justify-end">
                      <span className="rounded-md bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                        ارسال سریع
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      {discountPercent ? (
                        <Badge
                          variant="sale"
                          className="rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums"
                        >
                          {toPersianDigits(discountPercent)}٪
                        </Badge>
                      ) : (
                        <span />
                      )}

                      <div className="text-end">
                        <p className="text-xs sm:text-sm font-bold text-foreground tabular-nums">
                          {formatToman(product.price)}
                        </p>
                        {product.compareAtPrice && (
                          <p className="text-[11px] text-muted-foreground line-through tabular-nums mt-0.5">
                            {formatToman(product.compareAtPrice)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
