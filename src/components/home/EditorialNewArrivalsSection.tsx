"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button, Heading, ProductCard } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";
import { useWishlistStore } from "@/store/useWishlistStore";

/**
 * 4. Editorial New Arrivals Split Section ("استایل بهاره ۱۴۰۵")
 */
export function EditorialNewArrivalsSection() {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addTryOn = useTryOnStore((s) => s.addProduct);
  const featuredNew = PRODUCTS.slice(0, 2);

  return (
    <section>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Editorial Feature Card */}
          <div className="lg:col-span-5 relative min-h-[380px] rounded-2xl overflow-hidden border border-border bg-surface flex flex-col justify-end p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/editorial-couple.jpg"
              alt="کالکشن بهاره ۱۴۰۵"
              className="absolute inset-0 h-full w-full object-cover object-left"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />
            <div className="relative z-10 text-white">
              <div className="flex items-center gap-2.5">
                <span className="h-px w-6 bg-accent" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-wide text-white/85">
                  کالکشن جدید
                </span>
              </div>
              <Heading
                as="h2"
                size="xl"
                className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
              >
                تازه‌های بهار ۱۴۰۵
              </Heading>
              <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed max-w-sm">
                انتخابی از پارچه‌های طبیعی و برش‌های مدرن برای روزهای پیش رو.
              </p>
              <Link href="/shop?sort=newest" className="mt-5 inline-block">
                <Button variant="secondary" size="sm">
                  <span>مشاهده کالکشن</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* 2 Featured New Arrival Products */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredNew.map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                href={`/products/${product.slug}`}
                imageSrc={product.imageSrc}
                category={product.categoryName}
                price={product.price}
                compareAtPrice={product.compareAtPrice}
                rating={product.rating}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={() => toggleWishlist(product.id)}
                onTryOn={() => addTryOn(product.id)}
                onAddToCart={() => addItem(product)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
