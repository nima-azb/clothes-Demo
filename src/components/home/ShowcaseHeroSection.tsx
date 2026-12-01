"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { Button, cn, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import type { Product } from "@/types/store";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
const AUTOPLAY_INTERVAL_MS = 5000;

interface ShowcaseSlideConfig {
  productId: string;
  transparentImageSrc: string;
  isFootwear?: boolean;
  eyebrow: string;
  headline: string;
  subtitle: string;
}

const SHOWCASE_CONFIGS: ShowcaseSlideConfig[] = [
  {
    productId: "p-trench",
    transparentImageSrc: "/images/hero/trench-coat.png",
    eyebrow: "کالکشن پاییز و زمستان",
    headline: "وقار کلاسیک در هر دوخت",
    subtitle: "ترنچ‌کت پشمی شترمرغی با برش دقیق و ایستایی بی‌نقص",
  },
  {
    productId: "p-leather",
    transparentImageSrc: "/images/hero/leather-jacket.png",
    eyebrow: "ادیشن محدود چرم",
    headline: "جسارت و اصالت چرم طبیعی",
    subtitle: "کت چرم دانه کامل با یراق‌آلات مات و فرم مدرن",
  },
  {
    productId: "p-boots",
    transparentImageSrc: "/images/hero/chelsea-boots.png",
    isFootwear: true,
    eyebrow: "دست‌دوز ایتالیایی",
    headline: "گام‌هایی استوار در فصل سرد",
    subtitle: "نیم‌بوت چلسی جیر عسلی با زیره چرمی مقاوم",
  },
  {
    productId: "p-parka",
    transparentImageSrc: "/images/hero/mustard-parka.png",
    eyebrow: "منتخب استایل روزمره",
    headline: "گرما و سبکی در روزهای بارانی",
    subtitle: "پارکا کلاه‌دار ضدباد با طراحی کاربردی و رنگ گرم فصل",
  },
];

interface ResolvedShowcaseSlide extends ShowcaseSlideConfig {
  product: Product;
}

const SHOWCASE_SLIDES: ResolvedShowcaseSlide[] = SHOWCASE_CONFIGS.map(
  (config) => {
    const product = PRODUCTS.find((p) => p.id === config.productId);
    return product ? { ...config, product } : null;
  },
).filter((item): item is ResolvedShowcaseSlide => item !== null);

/**
 * Full-Screen Boutique Showcase Hero Section (Persian / RTL).
 * - Full-viewport clothing boutique & fitting room stage background
 * - Horizontal carousel where the garment cutout and editorial copy slide together as one unit
 * - Background-free transparent garment cutouts with zero card boxes, borders, or containers
 * - Horizontal prev/next controls + progress bar, swipe support, and auto-play with pause on hover
 */
export function ShowcaseHeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const [isPaused, setIsPaused] = React.useState(false);
  const dragStartXRef = React.useRef<number | null>(null);

  const totalSlides = SHOWCASE_SLIDES.length;
  const activeSlide = SHOWCASE_SLIDES[activeIndex];

  const goToIndex = React.useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      setDirection(dir);
      setActiveIndex((nextIndex + totalSlides) % totalSlides);
    },
    [totalSlides],
  );

  const goPrev = React.useCallback(() => {
    goToIndex(activeIndex - 1, -1);
  }, [activeIndex, goToIndex]);

  const goNext = React.useCallback(() => {
    goToIndex(activeIndex + 1, 1);
  }, [activeIndex, goToIndex]);

  React.useEffect(() => {
    if (isPaused || totalSlides <= 1) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, totalSlides]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goPrev();
      }
    },
    [goNext, goPrev],
  );

  if (!activeSlide) return null;

  // RTL horizontal slide motion: "next" enters from the left (-x) and exits to the right (+x)
  const combinedSlideVariants = {
    enter: (dir: 1 | -1) => ({
      x: dir > 0 ? -90 : 90,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: 1 | -1) => ({
      x: dir > 0 ? 90 : -90,
      opacity: 0,
      scale: 0.97,
    }),
  };

  const progressRatio = ((activeIndex + 1) / totalSlides) * 100;

  return (
    <section
      aria-label="معرفی محصولات شاخص فصل"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative overflow-hidden bg-background text-foreground outline-none h-[calc(100dvh-3.5rem)] sm:h-[calc(100dvh-4rem)] min-h-[580px]"
    >
      {/* FULL-SCREEN BOUTIQUE / FITTING ROOM BACKGROUND */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero/boutique-stage.jpg"
          alt=""
          className="h-full w-full object-cover object-center scale-[1.02] dark:brightness-[0.42] dark:contrast-[1.08] transition-[filter] duration-500"
        />

        {/* Editorial Readability Scrim */}
        <div className="absolute inset-0 bg-gradient-to-l from-background/85 via-background/25 to-background/45 dark:from-background/90 dark:via-background/35 dark:to-background/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#e3d9c8] via-[#e3d9c8]/20 to-background/25 dark:from-[#171512] dark:via-[#171512]/25 dark:to-background/35" />

        {/* Subtle STORE Architectural Wall Watermark */}
        <div className="absolute inset-x-0 top-[26%] -translate-y-1/2 flex justify-center overflow-hidden">
          <span className="select-none text-[18vw] sm:text-[13vw] lg:text-[10vw] font-black tracking-[0.3em] text-foreground/[0.04] dark:text-foreground/[0.06] leading-none">
            STORE
          </span>
        </div>
      </div>

      {/* MAIN FULL-SCREEN STAGE CONTENT */}
      <div
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-4 py-6 sm:px-8 sm:py-8 lg:px-14 lg:py-10 select-none touch-pan-y"
        onPointerDown={(e) => {
          dragStartXRef.current = e.clientX;
        }}
        onPointerUp={(e) => {
          if (dragStartXRef.current === null) return;
          const deltaX = e.clientX - dragStartXRef.current;
          dragStartXRef.current = null;
          if (Math.abs(deltaX) > 48) {
            if (deltaX > 0) goNext();
            else goPrev();
          }
        }}
      >
        {/* UNIFIED SLIDE: Text + Garment Image slide in & out together */}
        <div className="relative flex flex-1 min-h-0 items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeSlide.product.id}
              custom={direction}
              variants={combinedSlideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.52, ease: LUXURY_EASE }}
              className="flex h-full w-full flex-col-reverse items-center justify-center gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
            >
              {/* RIGHT IN RTL (Start): Editorial Headline, Subtitle & CTA */}
              <div className="w-full max-w-md text-center lg:text-right lg:w-[380px] xl:w-[440px] z-20 flex flex-col items-center lg:items-start">
                <span className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-accent backdrop-blur-md shadow-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {activeSlide.eyebrow}
                </span>

                <h1 className="mt-3 text-2xl sm:text-3xl xl:text-[2.5rem] font-extrabold tracking-tight leading-[1.2] text-foreground drop-shadow-xs">
                  {activeSlide.headline}
                </h1>

                <p className="mt-2 text-xs sm:text-base leading-relaxed text-foreground/80 max-w-sm">
                  {activeSlide.subtitle}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <div className="text-sm sm:text-base font-bold text-foreground">
                    {formatToman(activeSlide.product.price)}
                  </div>
                  {activeSlide.product.compareAtPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatToman(activeSlide.product.compareAtPrice)}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Link href={`/products/${activeSlide.product.slug}`}>
                    <Button
                      variant="primary"
                      size="lg"
                      className="rounded-xl px-6 shadow-lg"
                    >
                      <span>مشاهده محصول</span>
                      <ArrowLeft className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>

              {/* CENTER / END: Pure Background-Free Garment Cutout */}
              <div
                className={cn(
                  "relative flex flex-1 w-full h-full min-h-[240px] max-h-[48vh] sm:max-h-[56vh] lg:max-h-[72vh] justify-center",
                  activeSlide.isFootwear ? "items-end pb-6 sm:pb-10" : "items-center",
                )}
              >
                {/* Subtle Boutique Display Suspension Line for Hanging Garments */}
                {!activeSlide.isFootwear && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 h-10 sm:h-16 w-px -translate-x-1/2 bg-gradient-to-b from-accent/60 via-accent/25 to-transparent"
                  />
                )}

                <Link
                  href={`/products/${activeSlide.product.slug}`}
                  aria-label={activeSlide.product.title}
                  className="group relative flex h-full max-h-full items-center justify-center focus-visible:outline-none"
                >
                  {/* Grounding Floor Shadow */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-[100%] bg-black/30 blur-xl transition-transform duration-500 group-hover:scale-105 dark:bg-black/65",
                      activeSlide.isFootwear
                        ? "bottom-1 h-5 w-48 sm:w-64"
                        : "bottom-2 sm:bottom-4 h-4 w-40 sm:w-52",
                    )}
                  />

                  {/* Transparent Cutout Image — No Box, No Border, No Card */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeSlide.transparentImageSrc}
                    alt={activeSlide.product.title}
                    className={cn(
                      "w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03] drop-shadow-[0_22px_30px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_28px_36px_rgba(0,0,0,0.7)]",
                      activeSlide.isFootwear
                        ? "max-h-[200px] sm:max-h-[280px] lg:max-h-[340px]"
                        : "max-h-[280px] sm:max-h-[400px] lg:max-h-[520px]",
                    )}
                  />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* BOTTOM HORIZONTAL CONTROLS & PROGRESS BAR */}
        <div className="z-20 mt-2 flex items-center justify-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="محصول قبلی"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-surface/80 text-foreground backdrop-blur-md transition-all cursor-pointer",
              "hover:border-foreground/40 hover:bg-surface hover:scale-105 active:scale-95 shadow-xs",
            )}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div
            className="flex items-center gap-3"
            role="tablist"
            aria-label="انتخاب اسلاید محصول"
          >
            <div className="relative h-1 w-28 sm:w-40 overflow-hidden rounded-full bg-foreground/20">
              <motion.div
                className="h-full rounded-full bg-foreground"
                animate={{ width: `${progressRatio}%` }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
              />
            </div>

            <span className="text-[11px] font-semibold tracking-wider text-foreground/80 tabular-nums">
              {toPersianDigits(String(activeIndex + 1).padStart(2, "0"))} /{" "}
              {toPersianDigits(String(totalSlides).padStart(2, "0"))}
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="محصول بعدی"
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-surface/80 text-foreground backdrop-blur-md transition-all cursor-pointer",
              "hover:border-foreground/40 hover:bg-surface hover:scale-105 active:scale-95 shadow-xs",
            )}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
