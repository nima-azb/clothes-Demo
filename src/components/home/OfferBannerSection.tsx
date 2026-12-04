import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/design-system";

/**
 * 10. Special Offer Banner ("تا ۵۰٪ تخفیف روی منتخب فصل")
 */
export function OfferBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground px-6 py-12 sm:px-12 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-2.5">
            <span className="h-px w-6 bg-accent" aria-hidden="true" />
            <span className="inline-block text-xs font-semibold tracking-wider text-accent">
              پیشنهاد ویژه فصلی
            </span>
          </div>
          <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
            تا ۵۰٪ تخفیف روی اقلام پایانی فصل
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-primary-foreground/75 leading-relaxed">
            فروش ویژه برای مدت محدود روی اقلام برگزیده. فرصت را از دست ندهید و
            قطعه‌های دلخواهتان را پیش از اتمام موجودی تهیه کنید.
          </p>
        </div>

        <Link href="/shop?sale=true" className="shrink-0">
          <Button
            variant="secondary"
            size="lg"
            className="bg-background text-foreground hover:bg-surface-muted"
          >
            <span>خرید از حراج</span>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
