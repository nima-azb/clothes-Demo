"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow, Heading, ProductCard } from "@/design-system";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import type { Product } from "@/types/store";

export interface RelatedProductsSectionProps {
  products: Product[];
}

export function RelatedProductsSection({
  products,
}: RelatedProductsSectionProps) {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addTryOnProduct = useTryOnStore((s) => s.addProduct);

  if (products.length === 0) return null;

  return (
    <section className="border-t border-border/80 pt-12 sm:pt-16">
      <div className="flex items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <Eyebrow className="text-accent">پیشنهاد استایلیست</Eyebrow>
          <Heading as="h2" className="text-2xl sm:text-3xl">
            محصولات مرتبط و تکمیل استایل
          </Heading>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
        >
          مشاهده همه
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            title={item.title}
            href={`/products/${item.slug}`}
            imageSrc={item.imageSrc}
            price={item.price}
            compareAtPrice={item.compareAtPrice}
            rating={item.rating}
            category={item.categoryName}
            isNew={item.isNew}
            isSale={item.isSale}
            isWishlisted={wishlistIds.includes(item.id)}
            onToggleWishlist={() => toggleWishlist(item.id)}
            onTryOn={() => addTryOnProduct(item.id)}
            onAddToCart={() => addItem(item)}
          />
        ))}
      </div>
    </section>
  );
}
