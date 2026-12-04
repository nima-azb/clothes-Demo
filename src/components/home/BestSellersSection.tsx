"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  ShoppingBag,
} from "lucide-react";
import {
  Badge,
  Heading,
  RatingBadge,
  formatToman,
} from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

/**
 * 9. Best Sellers Carousel ("پرفروش‌ترین‌های استور")
 * Warm stone-banded carousel with frosted-glass quick actions.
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
    <section className="bg-surface-muted/45 border-y border-border/60 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="border-s-2 border-accent ps-4">
            <span className="block text-[11px] font-semibold tracking-wide text-accent">
              انتخاب مشتریان
            </span>
            <Heading
              as="h2"
              size="xl"
              className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight"
            >
              پرفروش‌ترین‌ها
            </Heading>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/shop?sort=popular"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors ms-1"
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
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory py-1 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {bestSellers.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group snap-start shrink-0 w-[75%] sm:w-[46%] md:w-[31%] lg:w-[24%] rounded-2xl bg-surface border border-border/80 overflow-hidden shadow-[0_4px_16px_rgba(20,20,19,0.04)] dark:shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/55 hover:shadow-[0_14px_30px_rgba(20,20,19,0.09)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-muted">
                  <Link
                    href={`/products/${product.slug}`}
                    className="block h-full w-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.imageSrc}
                      alt={product.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </Link>

                  <button
                    type="button"
                    aria-label={
                      isWishlisted
                        ? "حذف از علاقه‌مندی‌ها"
                        : "افزودن به علاقه‌مندی‌ها"
                    }
                    onClick={() => toggleWishlist(product.id)}
                    className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-surface/90 text-foreground border border-border/70 transition-all hover:bg-surface active:scale-95 cursor-pointer"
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
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all hover:bg-accent hover:text-accent-foreground active:scale-95 cursor-pointer"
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
