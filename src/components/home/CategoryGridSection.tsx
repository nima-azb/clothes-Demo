"use client";

import * as React from "react";
import Link from "next/link";
import { Heading } from "@/design-system";
import { CATEGORIES } from "@/data/catalog";

/**
 * 2. Category Carousel ("دسته بندی ها")
 * Continuously moves left; items exiting the left edge seamlessly re-enter from the right.
 */
export function CategoryGridSection() {
  const [isPaused, setIsPaused] = React.useState(false);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 overflow-hidden">
      <div className="mb-8 sm:mb-10">
        <Heading as="h2" size="xl">
          دسته‌بندی‌ها
        </Heading>
      </div>

      <div
        dir="ltr"
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="flex w-max gap-4 will-change-transform"
          style={{
            animation: "category-marquee-left 28s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {[...CATEGORIES, ...CATEGORIES].map((cat, index) => (
            <div
              key={`${cat.slug}-${index}`}
              dir="rtl"
              className="w-[180px] sm:w-[210px] lg:w-[220px] shrink-0"
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group relative block aspect-[4/5] rounded-lg overflow-hidden border border-border/60 bg-surface-muted"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.imageSrc}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-4 flex items-center justify-center text-center text-white">
                  <h3 className="text-sm sm:text-base font-semibold">
                    {cat.title}
                  </h3>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes category-marquee-left {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
