"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Heading, ProductCard } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";
import { useWishlistStore } from "@/store/useWishlistStore";

/**
 * 6. New Drops Auto-Playing 3.5-Card Carousel ("ویترین جدید")
 */
export function NewDropsSection() {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addTryOn = useTryOnStore((s) => s.addProduct);

  const drops = React.useMemo(
    () => PRODUCTS.filter((p) => p.isNew).slice(0, 8),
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
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-5 mb-8 sm:mb-10">
        <div>
          <div className="mb-2.5 h-[2px] w-10 bg-accent" aria-hidden="true" />
          <Heading
            as="h2"
            size="xl"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight"
          >
            ویترین جدید
          </Heading>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors shrink-0"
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
        {drops.map((product) => (
          <div
            key={product.id}
            className="snap-start shrink-0 w-[72%] sm:w-[calc((100%-2rem)/2.5)] lg:w-[calc((100%-3.75rem)/3.5)]"
          >
            <ProductCard
              title={product.title}
              href={`/products/${product.slug}`}
              imageSrc={product.imageSrc}
              category={product.categoryName}
              price={product.price}
              compareAtPrice={product.compareAtPrice}
              rating={product.rating}
              isSale={product.isSale}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={() => toggleWishlist(product.id)}
              onTryOn={() => addTryOn(product.id)}
              onAddToCart={() => addItem(product)}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
