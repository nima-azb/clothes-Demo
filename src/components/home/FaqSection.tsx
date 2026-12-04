"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Heading } from "@/design-system";
import { cn } from "@/design-system/utils/cn";

const FAQ_ITEMS = [
  {
    q: "چگونه سایز مناسب خود را انتخاب کنم؟",
    a: "در صفحه هر محصول جدول راهنمای سایز دقیق با اندازه‌های سانتی‌متری قرار دارد. همچنین می‌توانید از قابلیت پرو مجازی برای بررسی تن‌خور لباس استفاده کنید.",
  },
  {
    q: "ارسال سفارش‌ها چقدر زمان می‌برد؟",
    a: "سفارش‌های تهران طی ۱ تا ۲ روز کاری و سفارش‌های سایر شهرها طی ۲ تا ۴ روز کاری از طریق پست پیشتاز یا تیپاکس ارسال می‌شوند.",
  },
  {
    q: "آیا امکان تعویض سایز یا مرجوعی کالا وجود دارد؟",
    a: "بله، تا ۷ روز پس از دریافت سفارش در صورت استفاده نشدن و سالم بودن اتیکت، امکان تعویض سایز یا بازگشت وجه به‌صورت کامل فراهم است.",
  },
  {
    q: "ارسال رایگان شامل چه سفارش‌هایی می‌شود؟",
    a: "تمامی سفارش‌های بالای ۲٬۵۰۰٬۰۰۰ تومان در سراسر کشور به‌صورت رایگان ارسال می‌شوند.",
  },
  {
    q: "جنس پارچه‌ها و ضمانت کیفیت محصولات چگونه است؟",
    a: "تمامی پوشاک استور از الیاف طبیعی و پارچه‌های منتخب تهیه شده‌اند و پیش از ارسال توسط تیم کنترل کیفیت بررسی می‌شوند.",
  },
];

/**
 * 13. Frequently Asked Questions ("سوالات متداول")
 */
export function FaqSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="text-center mb-10 sm:mb-12">
        <div
          className="mx-auto mb-3 h-[2px] w-10 bg-accent"
          aria-hidden="true"
        />
        <Heading
          as="h2"
          size="xl"
          className="text-2xl sm:text-3xl font-extrabold tracking-tight"
        >
          پرسش‌های رایج پیش از خرید
        </Heading>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-xl border border-border bg-surface overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start text-sm sm:text-base font-semibold text-foreground hover:text-accent transition-colors"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={cn(
                    "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                    isOpen && "rotate-180 text-accent",
                  )}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed border-t border-border/50">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
