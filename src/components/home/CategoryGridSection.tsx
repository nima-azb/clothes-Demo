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
      <div className="mb-8 sm:mb-10 flex items-center gap-4">
        <Heading
          as="h2"
          size="xl"
          className="text-2xl sm:text-3xl font-extrabold tracking-tight shrink-0"
        >
          دسته‌بندی‌ها
        </Heading>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>

      <div
        dir="ltr"
        className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="category-marquee-track flex w-max gap-4 will-change-transform py-1"
          style={{
            animation: "category-marquee-left 28s linear infinite",
            animationPlayState: isPaused ? "paused" : "running",
          }}
        >
          {[...CATEGORIES, ...CATEGORIES].map((cat, index) => {
            const isClone = index >= CATEGORIES.length;
            return (
              <div
                key={`${cat.slug}-${index}`}
                dir="rtl"
                aria-hidden={isClone || undefined}
                className="w-[180px] sm:w-[210px] lg:w-[220px] shrink-0"
              >
                <Link
                  href={`/shop?category=${cat.slug}`}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative block aspect-[4/5] rounded-2xl overflow-hidden border border-border/80 bg-surface-muted shadow-[0_2px_10px_rgba(20,20,19,0.04)] dark:shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-[0_12px_24px_rgba(20,20,19,0.1)]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cat.imageSrc}
                    alt={isClone ? "" : cat.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/85 via-[#141413]/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4 flex flex-col items-center justify-center text-center text-white gap-1">
                    <span className="h-[2px] w-5 bg-accent/90 rounded-full transition-all duration-300 group-hover:w-8" aria-hidden="true" />
                    <h3 className="text-sm sm:text-base font-semibold tracking-tight">
                      {cat.title}
                    </h3>
                  </div>
                </Link>
              </div>
            );
          })}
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
        @media (prefers-reduced-motion: reduce) {
          .category-marquee-track {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
}
