"use client";

import * as React from "react";
import { Moon, Search, ShoppingBag, Sun, Heart } from "lucide-react";
import {
  Accordion,
  AlertBanner,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  CategoryCard,
  Divider,
  Drawer,
  EmptyState,
  Eyebrow,
  FormField,
  Heading,
  IconButton,
  Input,
  Modal,
  NewsletterForm,
  Pagination,
  PriceDisplay,
  ProductCard,
  QuantityStepper,
  RatingBadge,
  Skeleton,
  Swatch,
  Tabs,
  Text,
  Textarea,
  VariantSelector,
} from "@/design-system";

const PLACEHOLDER_PRODUCT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" fill="none"><rect width="600" height="800" fill="#e8e4dc"/><path d="M220 200 L300 160 L380 200 L430 320 L370 350 L350 280 L350 640 L250 640 L250 280 L230 350 L170 320 Z" fill="#9a7b4f" opacity="0.85"/><text x="300" y="720" text-anchor="middle" font-family="sans-serif" font-size="22" fill="#524e46">نمونه لباس</text></svg>`
  );

const PLACEHOLDER_CAT_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" fill="none"><rect width="600" height="750" fill="#272724"/><circle cx="300" cy="340" r="110" fill="#9a7b4f" opacity="0.5"/></svg>`
  );

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export default function DesignSystemPage() {
  const isDark = React.useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false
  );
  const [qty, setQty] = React.useState(1);
  const [selectedColor, setSelectedColor] = React.useState("camel");
  const [selectedSize, setSelectedSize] = React.useState("L");
  const [wishlisted, setWishlisted] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [showAlert, setShowAlert] = React.useState(true);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
          <div>
            <Eyebrow>DESIGN SYSTEM</Eyebrow>
            <Heading as="h1" size="md">
              سیستم طراحی اتمیک (Tokens · Atoms · Molecules · Organisms)
            </Heading>
          </div>
          <IconButton
            variant="outline"
            label={isDark ? "حالت روشن" : "حالت تاریک"}
            onClick={toggleTheme}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </IconButton>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 flex flex-col gap-14">
        {/* 1. Tokens */}
        <section className="flex flex-col gap-5">
          <div>
            <Eyebrow>۰۱ · TOKENS</Eyebrow>
            <Heading as="h2" size="lg" className="mt-1">
              پالت رنگی و تایپوگرافی
            </Heading>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { name: "Background", cls: "bg-background border-border" },
              { name: "Surface", cls: "bg-surface border-border" },
              { name: "Surface Muted", cls: "bg-surface-muted border-border" },
              { name: "Primary", cls: "bg-primary border-primary" },
              { name: "Accent", cls: "bg-accent border-accent" },
              { name: "Sale", cls: "bg-sale border-sale" },
            ].map((swatch) => (
              <div key={swatch.name} className="rounded-lg border border-border bg-surface p-2.5">
                <div className={`h-12 w-full rounded-md border ${swatch.cls}`} />
                <p className="mt-2 text-xs font-medium">{swatch.name}</p>
              </div>
            ))}
          </div>
        </section>

        <Divider />

        {/* 2. Atoms */}
        <section className="flex flex-col gap-6">
          <div>
            <Eyebrow>۰۲ · ATOMS</Eyebrow>
            <Heading as="h2" size="lg" className="mt-1">
              اتم‌ها (اجزای پایه)
            </Heading>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Buttons */}
            <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4">
              <Heading as="h3" size="sm">دکمه‌ها (Button & IconButton)</Heading>
              <div className="flex flex-wrap gap-2.5">
                <Button variant="primary">اصلی</Button>
                <Button variant="secondary">ثانویه</Button>
                <Button variant="outline">خط‌دور</Button>
                <Button variant="ghost">شبح</Button>
                <Button variant="danger">حذف</Button>
                <Button isLoading>در حال ارسال</Button>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <IconButton variant="surface" label="علاقه‌مندی">
                  <Heart className="h-4 w-4" />
                </IconButton>
                <IconButton variant="primary" label="سبد خرید">
                  <ShoppingBag className="h-4 w-4" />
                </IconButton>
                <Swatch colorHex="#b8926a" label="شترمرغی" selected />
                <Swatch colorHex="#1f2937" label="سرمه‌ای" />
                <Swatch colorHex="#3f4e3a" label="زیتونی" />
              </div>
            </div>

            {/* Badges, Avatars, Skeleton */}
            <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4">
              <Heading as="h3" size="sm">نشان‌ها، آواتار و اسکلتون</Heading>
              <div className="flex flex-wrap gap-2">
                <Badge variant="default">پیش‌فرض</Badge>
                <Badge variant="sale">تخفیف ویژه</Badge>
                <Badge variant="new">جدید</Badge>
                <Badge variant="accent">منتخب</Badge>
                <Badge variant="outline">خط‌دور</Badge>
                <Badge variant="muted">کم‌رنگ</Badge>
              </div>
              <div className="flex items-center gap-3">
                <Avatar alt="امیررضا" size="sm" />
                <Avatar alt="سارا محمدی" size="md" />
                <Avatar alt="کیانوش راد" size="lg" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-4 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            </div>

            {/* Inputs */}
            <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4 md:col-span-2">
              <Heading as="h3" size="sm">فیلدهای ورودی (Input & Textarea)</Heading>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input placeholder="جستجو در محصولات..." startIcon={<Search className="h-4 w-4" />} />
                <Input placeholder="ورودی دارای خطا" hasError defaultValue="مقدار نامعتبر" />
              </div>
              <Textarea placeholder="توضیحات سفارش یا پیام خود را بنویسید..." />
            </div>
          </div>
        </section>

        <Divider />

        {/* 3. Molecules */}
        <section className="flex flex-col gap-6">
          <div>
            <Eyebrow>۰۳ · MOLECULES</Eyebrow>
            <Heading as="h2" size="lg" className="mt-1">
              مولکول‌ها (اجزای ترکیبی)
            </Heading>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4">
              <Breadcrumb
                items={[
                  { label: "خانه", href: "/" },
                  { label: "فروشگاه", href: "/shop" },
                  { label: "کت و پالتو" },
                ]}
              />
              <PriceDisplay price={4850000} compareAtPrice={6200000} showDiscountBadge size="lg" />
              <div className="flex items-center gap-6">
                <RatingBadge rating={4.6} reviewCount={28} />
                <QuantityStepper value={qty} onChange={setQty} />
              </div>
              <FormField label="نام کامل" required hint="نام شما روی فاکتور ثبت می‌شود.">
                <Input placeholder="مثلاً: علی رضایی" />
              </FormField>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-5">
              <VariantSelector
                label="انتخاب رنگ"
                type="color"
                selectedValue={selectedColor}
                onSelect={setSelectedColor}
                options={[
                  { value: "camel", label: "شترمرغی", colorHex: "#b8926a" },
                  { value: "charcoal", label: "ذغالی", colorHex: "#2c2c2a" },
                  { value: "navy", label: "سرمه‌ای", colorHex: "#1e293b" },
                ]}
              />
              <VariantSelector
                label="انتخاب سایز"
                type="size"
                selectedValue={selectedSize}
                onSelect={setSelectedSize}
                options={[
                  { value: "S", label: "S" },
                  { value: "M", label: "M" },
                  { value: "L", label: "L" },
                  { value: "XL", label: "XL", disabled: true },
                ]}
              />
              {showAlert && (
                <AlertBanner
                  variant="info"
                  title="حالت نمایشی"
                  description="این سیستم طراحی به‌صورت مستقل قابل استفاده در پروژه‌های دیگر است."
                  onDismiss={() => setShowAlert(false)}
                />
              )}
            </div>
          </div>

          <EmptyState
            icon={<ShoppingBag className="h-5 w-5" />}
            title="سبد خرید شما خالی است"
            description="محصولاتی که به سبد اضافه می‌کنید در این بخش نمایش داده می‌شوند."
            action={<Button variant="primary" size="sm">مشاهده فروشگاه</Button>}
          />
        </section>

        <Divider />

        {/* 4. Organisms */}
        <section className="flex flex-col gap-6">
          <div>
            <Eyebrow>۰۴ · ORGANISMS</Eyebrow>
            <Heading as="h2" size="lg" className="mt-1">
              ارگانیسم‌ها (بلوک‌های کامل رابط کاربری)
            </Heading>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <ProductCard
              title="ترنچ‌کت پشمی شترمرغی"
              href="#"
              imageSrc={PLACEHOLDER_PRODUCT_SVG}
              category="کت و پالتو"
              price={5400000}
              compareAtPrice={6800000}
              rating={4.8}
              isNew
              isSale
              isWishlisted={wishlisted}
              onToggleWishlist={() => setWishlisted((v) => !v)}
              onTryOn={() => setDrawerOpen(true)}
              onAddToCart={() => setDrawerOpen(true)}
            />

            <CategoryCard
              title="کت و پالتوهای زمستانی"
              href="#"
              imageSrc={PLACEHOLDER_CAT_SVG}
              productCount={14}
              layout="grid"
            />

            <div className="flex flex-col gap-4">
              <CategoryCard
                title="پیراهن‌های لینن"
                href="#"
                imageSrc={PLACEHOLDER_CAT_SVG}
                productCount={9}
                layout="list"
              />
              <div className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-4">
                <Heading as="h3" size="sm">پنجره‌ها و فرم خبرنامه</Heading>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={() => setModalOpen(true)}>
                    باز کردن Modal
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => setDrawerOpen(true)}>
                    باز کردن Drawer
                  </Button>
                </div>
                <NewsletterForm />
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-5">
              <Tabs
                items={[
                  {
                    id: "desc",
                    label: "توضیحات محصول",
                    content: (
                      <Text variant="muted">
                        دوخته‌شده از پشم مرینوس با آستر تنفس‌پذیر و برش کلاسیک مناسب استایل روزمره و رسمی.
                      </Text>
                    ),
                  },
                  {
                    id: "reviews",
                    label: "نظرات خریداران (۱۲)",
                    content: (
                      <Text variant="muted">
                        کیفیت پارچه و تن‌خور دقیقاً مطابق تصویر است. ارسال سریع و بسته‌بندی شیک.
                      </Text>
                    ),
                  },
                ]}
              />
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <Accordion
                defaultOpenIds={["q1"]}
                items={[
                  {
                    id: "q1",
                    title: "شرایط بازگشت کالا چگونه است؟",
                    content: "تا ۳۰ روز پس از تحویل، در صورت استفاده نشدن کالا امکان تعویض یا مرجوع وجود دارد.",
                  },
                  {
                    id: "q2",
                    title: "ارسال رایگان برای چه سفارش‌هایی فعال است؟",
                    content: "برای سفارش‌های بالای ۲,۵۰۰,۰۰۰ تومان ارسال به سراسر کشور رایگان است.",
                  },
                ]}
              />
            </div>
          </div>

          <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
        </section>
      </main>

      {/* Interactive Modal & Drawer */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="پیش‌نمایش مودال سیستم طراحی"
        description="این مودال با کلید Esc یا کلیک روی پس‌زمینه بسته می‌شود."
      >
        <Text variant="muted" className="mb-4">
          می‌توانید از این کامپوننت برای جستجو، ورود کاربر یا تنظیم کلید API اتاق پرو استفاده کنید.
        </Text>
        <div className="flex justify-end gap-2">
          <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
            بستن
          </Button>
          <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
            تایید
          </Button>
        </div>
      </Modal>

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="کشوی نمونه (سبد خرید / اتاق پرو)"
        side="end"
        footer={
          <Button fullWidth onClick={() => setDrawerOpen(false)}>
            ادامه خرید
          </Button>
        }
      >
        <Text variant="muted">
          این کشو در چیدمان راست‌به‌چپ (RTL) به‌صورت خودکار از سمت چپ باز می‌شود.
        </Text>
      </Drawer>
    </div>
  );
}
