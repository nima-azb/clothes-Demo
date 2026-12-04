"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";

/**
 * 3. Special Sales Carousel ("فروش ویژه")
 * Simple horizontal carousel with a leading promo column and clean product cards.
 */
export function SpecialSalesSection() {
  const saleProducts = React.useMemo(() => {
    const onSale = PRODUCTS.filter((p) => p.isSale);
    const others = PRODUCTS.filter((p) => !p.isSale);
    return [...onSale, ...others].slice(0, 8);
  }, []);

  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const leadProduct = saleProducts[0];

  const scrollStep = (direction: "next" | "prev") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 12 : 240;
    el.scrollBy({ left: direction === "next" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="relative rounded-2xl bg-accent text-accent-foreground p-4 sm:p-5 overflow-hidden">
        <div className="flex items-stretch gap-4">
          {/* Leading Promo Column (Start / Right in RTL) */}
          <div className="w-[130px] sm:w-[165px] shrink-0 flex flex-col items-center justify-between py-4 px-2 text-center">
            <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
              فروش ویژه
            </h2>

            {leadProduct && (
              <Link
                href="/shop?sale=true"
                className="my-4 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-surface p-1.5 shadow-sm overflow-hidden transition-transform duration-300 hover:scale-105"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leadProduct.imageSrc}
                  alt="فروش ویژه"
                  className="h-full w-full rounded-full object-cover"
                />
              </Link>
            )}

            <Link
              href="/shop?sale=true"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold hover:opacity-80 transition-opacity"
            >
              <span>مشاهده همه</span>
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>

          {/* Carousel Track + Floating Arrows */}
          <div className="relative flex-1 min-w-0">
            <button
              type="button"
              onClick={() => scrollStep("prev")}
              aria-label="قبلی"
              className="hidden sm:flex absolute top-1/2 -translate-y-1/2 start-2 z-10 h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-foreground border border-border shadow-md transition-transform hover:scale-105"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollStep("next")}
              aria-label="بعدی"
              className="flex absolute top-1/2 -translate-y-1/2 end-2 z-10 h-9 w-9 items-center justify-center rounded-full bg-surface/95 text-foreground border border-border shadow-md transition-transform hover:scale-105"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div
              ref={trackRef}
              className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {saleProducts.map((product) => {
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
                    className="group snap-start shrink-0 w-[165px] sm:w-[195px] lg:w-[210px] rounded-xl bg-surface text-foreground p-3 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-muted mb-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1">
                        {product.title}
                      </h3>

                      <div className="flex items-center justify-between gap-1.5">
                        {discountPercent ? (
                          <Badge variant="sale" className="text-[10px] px-1.5 py-0.5 tabular-nums">
                            {toPersianDigits(discountPercent)}٪
                          </Badge>
                        ) : (
                          <span />
                        )}
                        <span className="text-xs sm:text-sm font-bold text-foreground tabular-nums">
                          {formatToman(product.price)}
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
