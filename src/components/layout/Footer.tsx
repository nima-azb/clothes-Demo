"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { Divider, NewsletterForm, toPersianDigits } from "@/design-system";

const PAYMENT_BADGES = [
  "کارت بانکی شتاب",
  "کیف پول دیجیتال",
  "انتقال بانکی",
  "پرداخت موبایلی",
  "پرداخت در محل",
];

/**
 * Full-featured Persian RTL storefront Footer matching the reference site's columns,
 * newsletter form, contact details, payment badges, and back-to-top button.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <Link
              href="/"
              className="text-xl font-extrabold tracking-[0.2em] text-foreground w-fit"
            >
              STORE
            </Link>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm">
              پوشاک منتخب و مدرن برای استایل‌های ماندگار. کمد لباس خود را با
              قطعه‌های باکیفیت و طراحی متمایز ارتقا دهید.
            </p>

            <div className="pt-2">
              <h3 className="text-xs font-bold text-foreground mb-2">خبرنامه استور</h3>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                از کالکشن‌های جدید، پیشنهادهای ویژه و تخفیف‌های فصلی زودتر از همه باخبر شوید.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-wide text-foreground">فروشگاه</h3>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link href="/shop?sort=newest" className="hover:text-foreground transition-colors">
                    جدیدترین‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/shop?sort=popular" className="hover:text-foreground transition-colors">
                    پرفروش‌ترین‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/shop?sale=true" className="hover:text-foreground transition-colors">
                    حراج و تخفیف‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/shop" className="hover:text-foreground transition-colors">
                    همه محصولات
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-wide text-foreground">دسترسی سریع</h3>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link href="/categories" className="hover:text-foreground transition-colors">
                    دسته‌بندی‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/account/wishlist" className="hover:text-foreground transition-colors">
                    علاقه‌مندی‌ها
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-foreground transition-colors">
                    سبد خرید
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:text-foreground transition-colors">
                    حساب کاربری
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-wide text-foreground">پشتیبانی و شرکت</h3>
              <ul className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
                <li>
                  <Link href="/faq" className="hover:text-foreground transition-colors">
                    سوالات متداول
                  </Link>
                </li>
                <li>
                  <Link href="/track-order" className="hover:text-foreground transition-colors">
                    پیگیری سفارش
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    درباره ما
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground transition-colors">
                    تماس با ما
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h3 className="text-xs font-bold tracking-wide text-foreground">تماس</h3>
              <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span dir="ltr">hello@store-demo.ir</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-accent shrink-0" />
                  <span dir="ltr">{toPersianDigits("021-8800-0000")}</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                  <span>تهران، خیابان فرشته، پلاک ۱۲</span>
                </li>
                <li className="text-[11px] text-muted-foreground/80">
                  شنبه تا پنج‌شنبه، ۹ تا ۱۸
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Divider className="my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-muted-foreground me-1">
              روش‌های پرداخت:
            </span>
            {PAYMENT_BADGES.map((badge) => (
              <span
                key={badge}
                className="rounded-md border border-border bg-surface-muted px-2.5 py-1 text-[11px] text-muted-foreground"
              >
                {badge}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <p className="text-xs text-muted-foreground">
              © {toPersianDigits(1405)} STORE. تمامی حقوق محفوظ است.
            </p>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="بازگشت به بالا"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-foreground hover:border-foreground/40 transition-colors cursor-pointer"
            >
              <span>بالا</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
