"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowLeft, Award, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/design-system";

const FEATURES = [
  {
    icon: Truck,
    title: "ارسال رایگان",
    description: "سفارش بالای ۲.۵ میلیون",
  },
  {
    icon: RotateCcw,
    title: "بازگشت آسان",
    description: "ضمانت ۳۰ روزه بازگشت",
  },
  {
    icon: ShieldCheck,
    title: "پرداخت امن",
    description: "درگاه پرداخت ۱۰۰٪ ایمن",
  },
  {
    icon: Award,
    title: "کیفیت ممتاز",
    description: "پوشاک منتخب و دست‌چین",
  },
];

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: LUXURY_EASE },
  },
};

/**
 * Redesigned Hero section powered by Framer Motion:
 * scroll-linked background parallax, smooth Ken Burns settle, staggered editorial reveal,
 * pill CTA micro-interactions, and scroll-triggered value propositions strip.
 */
export function HeroSection() {
  const heroRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <>
      <section
        ref={heroRef}
        className="relative -mt-14 sm:-mt-16 flex min-h-[560px] sm:min-h-[640px] lg:min-h-[86vh] items-end md:items-center overflow-hidden"
      >
        {/* Animated Background Image with Parallax & Ken Burns Settle */}
        <motion.div
          style={{ y: bgY }}
          initial={{ scale: 1.08, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: LUXURY_EASE }}
          className="absolute inset-0 will-change-transform"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/hero-editorial.jpg"
            alt="کالکشن جدید ۱۴۰۵ استور"
            className="h-full w-full object-cover object-[18%_top] md:object-center select-none"
          />
        </motion.div>

        {/* Directional Gradient Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/70 to-background/15 md:bg-gradient-to-l md:from-background/95 md:via-background/55 md:to-transparent"
        />

        {/* Staggered Editorial Content */}
        <motion.div
          style={{ opacity: contentOpacity }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:py-24"
        >
          <div className="max-w-xl flex flex-col items-start text-start">
            <motion.span
              variants={itemVariants}
              className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-muted-foreground"
            >
              کالکشن جدید ۱۴۰۵
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="mt-3 sm:mt-4 text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight leading-[1.15] text-foreground"
            >
              <span className="block">استایل خود را</span>
              <span className="block font-extrabold text-foreground mt-1">
                متمایز کنید
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-4 sm:mt-5 max-w-md text-xs sm:text-base text-muted-foreground leading-relaxed"
            >
              قطعه‌های جاودانه، دست‌چین‌شده برای استایل‌های مدرن. برندهای ممتاز،
              سبکی متمایز و ماندگار.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3"
            >
              <Link href="/shop">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    size="lg"
                    className="rounded-full bg-accent text-white hover:opacity-95 px-7 shadow-sm"
                  >
                    <span>مشاهده فروشگاه</span>
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/shop?sort=newest">
                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full border-foreground/25 bg-surface/65 backdrop-blur-md hover:bg-surface px-7"
                  >
                    جدیدترین‌ها
                  </Button>
                </motion.div>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Floating Scroll Cue (Desktop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75, y: [0, 6, 0] }}
          transition={{
            opacity: { delay: 1.1, duration: 0.6 },
            y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
          }}
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 items-center gap-1.5 text-[11px] font-medium text-muted-foreground"
        >
          <span>اسکرول کنید</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </motion.div>
      </section>

      {/* Compact 2x2 (Mobile) / 4-Column (Desktop) Value Propositions Strip */}
      <section className="border-y border-border bg-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4 gap-px">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: LUXURY_EASE }}
                className="flex flex-col sm:flex-row items-center text-center sm:text-start gap-2 sm:gap-3.5 bg-surface px-3 sm:px-6 py-4 sm:py-5"
              >
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-surface-muted text-accent">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xs sm:text-sm font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-[11px] sm:text-xs text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
