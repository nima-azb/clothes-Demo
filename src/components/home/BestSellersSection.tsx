"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Heart, ShoppingBag } from "lucide-react";
import {
  Badge,
  Eyebrow,
  Heading,
  IconButton,
  RatingBadge,
  formatToman,
  toPersianDigits,
} from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

/**
 * 9. Best Sellers Carousel ("پرفروش‌ترین‌های استور")
 * Uses a distinct editorial card style with rank badge & bottom overlay actions.
 */
export function BestSellersSection() {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);

  const bestSellers = React.useMemo(
    () => PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8),
    [],
  );
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [isPaused, setIsPaused] = React.useState(false);

  const scrollStep = React.useCallback((direction: "next" | "prev") => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 20 : 320;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === "next") {
      const current = Math.abs(el.scrollLeft);
      if (current >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    } else {
      const current = Math.abs(el.scrollLeft);
      if (current <= 8) {
        el.scrollTo({ left: -maxScroll, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }
  }, []);

  React.useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      scrollStep("next");
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused, scrollStep]);

  return (
    <section className="border-y border-border bg-surface-muted/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <Eyebrow>محبوب‌ترین‌ها</Eyebrow>
            <Heading as="h2" size="xl" className="mt-1.5">
              پرفروش‌ترین‌های <span className="text-accent">استور</span>
            </Heading>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <IconButton
              label="قبلی"
              variant="outline"
              size="sm"
              onClick={() => scrollStep("prev")}
            >
              <ChevronRight className="h-4 w-4" />
            </IconButton>
            <IconButton
              label="بعدی"
              variant="outline"
              size="sm"
              onClick={() => scrollStep("next")}
            >
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
            <Link
              href="/shop?sort=popular"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors ms-2"
            >
              <span>مشاهده همه</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {bestSellers.map((product, index) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group snap-start shrink-0 w-[75%] sm:w-[46%] md:w-[31%] lg:w-[24%] rounded-2xl bg-surface border border-border overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                  <Link href={`/products/${product.slug}`} className="block h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.imageSrc}
                      alt={product.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>

                  <span className="absolute top-3 start-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold tabular-nums shadow">
                    #{toPersianDigits(index + 1)}
                  </span>

                  <button
                    type="button"
                    aria-label={isWishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-foreground border border-border/70 transition-colors hover:bg-surface"
                  >
                    <Heart
                      className={
                        isWishlisted ? "h-4 w-4 fill-sale text-sale" : "h-4 w-4"
                      }
                    />
                  </button>

                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl bg-surface/95 backdrop-blur-sm border border-border/80 px-3 py-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-accent truncate">
                        {product.categoryName}
                      </p>
                      <p className="text-xs font-bold text-foreground tabular-nums truncate">
                        {formatToman(product.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addItem(product)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                      aria-label="افزودن به سبد خرید"
                    >
                      <ShoppingBag className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="p-4 flex items-center justify-between gap-2">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-sm font-semibold text-foreground hover:text-accent transition-colors truncate"
                  >
                    {product.title}
                  </Link>
                  <div className="shrink-0 flex items-center gap-1.5">
                    {product.isSale && <Badge variant="sale">حراج</Badge>}
                    <RatingBadge rating={product.rating} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
