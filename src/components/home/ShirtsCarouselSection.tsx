"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, ShoppingBag } from "lucide-react";
import { Badge, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";

/**
 * 8. Shirts & Blouses ("شومیز") Carousel
 * Structured horizontal strip with underlined section title and divider-separated cards.
 */
export function ShirtsCarouselSection() {
  const addItem = useCartStore((s) => s.addItem);

  const shirts = React.useMemo(() => {
    const primary = PRODUCTS.filter((p) => p.categorySlug === "shirts");
    const extras = PRODUCTS.filter(
      (p) => p.categorySlug !== "shirts" && p.categorySlug !== "shoes-sneakers",
    );
    return [...primary, ...extras].slice(0, 8);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="rounded-2xl border border-border/90 bg-surface overflow-hidden shadow-[0_4px_20px_rgba(20,20,19,0.03)] dark:shadow-none">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-border/80 bg-surface-muted/45 px-5 pt-4">
          <div className="flex items-baseline gap-3 border-b-2 border-accent pb-3">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground">
              شومیز
            </h2>
          </div>

          <Link
            href="/shop?category=shirts"
            className="inline-flex items-center gap-1 pb-3 text-xs sm:text-sm font-semibold text-accent hover:opacity-80 transition-opacity"
          >
            <span>مشاهده همه</span>
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </div>

        {/* Carousel Track */}
        <div className="relative">
          <div className="flex overflow-x-auto scroll-smooth snap-x snap-mandatory divide-x divide-x-reverse divide-border/70 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                <article
                  key={product.id}
                  className="group snap-start shrink-0 w-[62%] sm:w-[34%] md:w-[25%] lg:w-[20%] p-4 flex flex-col justify-between transition-colors hover:bg-surface-muted/50"
                >
                  <div>
                    <div className="h-5 mb-2 flex items-center justify-between">
                      {product.isSale ? (
                        <span className="text-[11px] font-bold text-sale">
                          فروش ویژه
                        </span>
                      ) : product.isNew ? (
                        <span className="text-[11px] font-semibold text-accent">
                          جدید
                        </span>
                      ) : (
                        <span />
                      )}

                      {product.colors.length > 0 && (
                        <div
                          className="flex items-center gap-1"
                          aria-hidden="true"
                        >
                          {product.colors.slice(0, 3).map((c) => (
                            <span
                              key={c.label}
                              className="h-2.5 w-2.5 rounded-full border border-border/80"
                              style={{ backgroundColor: c.hex }}
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    <Link
                      href={`/products/${product.slug}`}
                      className="relative block aspect-square w-full overflow-hidden rounded-xl bg-surface-muted ring-1 ring-inset ring-black/5 dark:ring-white/5 mb-3"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>

                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-2 min-h-[2.4rem] leading-snug group-hover:text-accent transition-colors">
                        {product.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="mt-3 flex items-end justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => addItem(product)}
                      aria-label={`افزودن ${product.title} به سبد خرید`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-surface-muted/90 text-foreground transition-all hover:bg-accent hover:text-accent-foreground hover:border-accent active:scale-95 cursor-pointer"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                    </button>

                    <div className="flex items-end gap-2">
                      {discountPercent && (
                        <Badge
                          variant="sale"
                          className="rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums"
                        >
                          {toPersianDigits(discountPercent)}٪
                        </Badge>
                      )}

                      <div className="text-end">
                        {product.compareAtPrice && (
                          <p className="text-[11px] text-muted-foreground line-through tabular-nums">
                            {formatToman(product.compareAtPrice)}
                          </p>
                        )}
                        <p className="text-xs sm:text-sm font-bold text-foreground tabular-nums">
                          {formatToman(product.price)}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
