"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { Badge, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";

/**
 * 3. Special Sales Carousel ("حراج منتخب فصل")
 * Warm brass-toned editorial strip with a leading promo column and sale cards.
 */
export function SpecialSalesSection() {
  const saleProducts = React.useMemo(() => {
    const onSale = PRODUCTS.filter((p) => p.isSale);
    const others = PRODUCTS.filter((p) => !p.isSale);
    return [...onSale, ...others].slice(0, 8);
  }, []);

  const leadProduct = saleProducts[0];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="relative rounded-2xl border border-accent/30 bg-gradient-to-br from-[#9a7b4f] via-[#8b6d43] to-[#745935] dark:from-[#262018] dark:via-[#1d1913] dark:to-[#15120e] text-white dark:text-foreground p-4 sm:p-5 overflow-hidden shadow-[0_8px_30px_rgba(154,123,79,0.18)] dark:shadow-none">
        <div className="flex items-stretch gap-4">
          {/* Leading Promo Column (Start / Right in RTL) */}
          <div className="w-[136px] sm:w-[175px] shrink-0 flex flex-col items-center justify-between py-4 px-2 text-center">
            <div className="space-y-1.5">
              <span className="inline-block text-[11px] font-semibold tracking-wide text-white/80 dark:text-accent">
                پیشنهاد محدود
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight leading-snug">
                حراج منتخب فصل
              </h2>
              <div
                className="mx-auto h-px w-8 bg-white/35 dark:bg-accent/40"
                aria-hidden="true"
              />
            </div>

            {leadProduct && (
              <Link
                href="/shop?sale=true"
                className="my-4 flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-surface p-1.5 ring-2 ring-white/25 dark:ring-accent/30 shadow-md overflow-hidden transition-transform duration-300 hover:scale-105"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leadProduct.imageSrc}
                  alt="حراج منتخب فصل"
                  loading="lazy"
                  className="h-full w-full rounded-full object-cover"
                />
              </Link>
            )}

            <Link
              href="/shop?sale=true"
              className="inline-flex items-center gap-1 rounded-full bg-white/15 dark:bg-accent/15 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white dark:text-accent hover:bg-white/25 dark:hover:bg-accent/25 transition-colors"
            >
              <span>مشاهده همه</span>
              <ChevronLeft className="h-4 w-4" />
            </Link>
          </div>

          {/* Carousel Track */}
          <div className="relative flex-1 min-w-0">
            <div className="flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {saleProducts.map((product) => {
                const discountPercent =
                  product.compareAtPrice &&
                  product.compareAtPrice > product.price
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
                    className="group snap-start shrink-0 w-[165px] sm:w-[195px] lg:w-[210px] rounded-xl border border-black/5 dark:border-border/80 bg-surface text-foreground p-3 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg"
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-muted mb-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1 group-hover:text-accent transition-colors">
                        {product.title}
                      </h3>

                      <div className="flex items-end justify-between gap-1.5">
                        {discountPercent ? (
                          <Badge
                            variant="sale"
                            className="text-[10px] px-1.5 py-0.5 tabular-nums"
                          >
                            {toPersianDigits(discountPercent)}٪
                          </Badge>
                        ) : (
                          <span />
                        )}
                        <div className="text-end">
                          {product.compareAtPrice && (
                            <p className="text-[10px] text-muted-foreground line-through tabular-nums">
                              {formatToman(product.compareAtPrice)}
                            </p>
                          )}
                          <p className="text-xs sm:text-sm font-bold text-foreground tabular-nums">
                            {formatToman(product.price)}
                          </p>
                        </div>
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
