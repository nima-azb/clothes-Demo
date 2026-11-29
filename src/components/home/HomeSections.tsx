"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import {
  Avatar,
  Badge,
  Button,
  CategoryCard,
  Eyebrow,
  Heading,
  IconButton,
  ProductCard,
  RatingBadge,
  Text,
  formatToman,
  toPersianDigits,
} from "@/design-system";
import {
  CATEGORIES,
  CUSTOMER_REVIEWS,
  PILLARS,
  PRODUCTS,
} from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";
import { useWishlistStore } from "@/store/useWishlistStore";

function useProductActions() {
  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addTryOn = useTryOnStore((s) => s.addProduct);
  return { addItem, wishlistIds, toggleWishlist, addTryOn };
}

/** 1. Editorial Pillars ("سه وسواسِ آرام") */
export function PillarsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <Eyebrow>آنچه ما دست‌چین می‌کنیم</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            سه وسواسِ <span className="text-accent">آرام</span>
          </Heading>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors shrink-0"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PILLARS.map((pillar) => (
          <Link
            key={pillar.roman}
            href={pillar.href}
            className="group flex flex-col justify-between rounded-xl border border-border bg-surface overflow-hidden transition-all hover:border-foreground/35"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pillar.imageSrc}
                alt={pillar.productTitle}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-3 start-3 flex h-8 w-8 items-center justify-center rounded-full bg-surface/90 text-xs font-bold text-foreground border border-border">
                {pillar.roman}
              </span>
            </div>

            <div className="p-5 flex flex-col gap-2">
              <span className="text-[11px] font-semibold text-accent">
                {pillar.eyebrow}
              </span>
              <Heading as="h3" size="md">
                {pillar.title}
              </Heading>
              <Text variant="muted" className="text-xs sm:text-sm">
                {pillar.body}
              </Text>
              <div className="mt-3 pt-3 border-t border-border/70 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">
                  نمایش در تصویر: <strong className="text-foreground">{pillar.productTitle}</strong>
                </span>
                <span className="font-semibold text-accent">خرید</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** 2. Editorial New Arrivals Split Section ("کالکشن بهاره") */
export function EditorialNewArrivalsSection() {
  const { addItem, wishlistIds, toggleWishlist, addTryOn } = useProductActions();
  const featuredNew = PRODUCTS.slice(0, 2);

  return (
    <section className="border-y border-border bg-surface-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Editorial Feature Card */}
          <div className="lg:col-span-5 relative min-h-[380px] rounded-2xl overflow-hidden border border-border bg-surface flex flex-col justify-end p-6 sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/products/editorial-couple.jpg"
              alt="تازه‌رسیده‌های بهاره"
              className="absolute inset-0 h-full w-full object-cover object-left"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
            />
            <div className="relative z-10 text-white">
              <Badge variant="accent">تازه‌رسیده‌ها</Badge>
              <Heading as="h2" size="xl" className="mt-3 text-white">
                منتخب بهاره ۱۴۰۵
              </Heading>
              <p className="mt-2 text-xs sm:text-sm text-white/80 leading-relaxed max-w-sm">
                اساسی‌ترین قطعه‌ها برای فصل پیش رو؛ انتخاب‌شده با وسواس در دوخت و جنس پارچه.
              </p>
              <Link href="/shop?sort=newest" className="mt-5 inline-block">
                <Button variant="secondary" size="sm">
                  <span>مشاهده همه تازه‌ها</span>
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
                isNew={product.isNew}
                isSale={product.isSale}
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

/** 3. Shop by Category ("خرید بر اساس دسته‌بندی") */
export function CategoryGridSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <Eyebrow>سبک خود را پیدا کنید</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            خرید بر اساس <span className="text-accent">دسته‌بندی</span>
          </Heading>
        </div>
        <Link
          href="/categories"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors shrink-0"
        >
          <span>همه دسته‌ها</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.slug}
            title={cat.title}
            href={`/shop?category=${cat.slug}`}
            imageSrc={cat.imageSrc}
            productCount={cat.productCount}
            layout="grid"
          />
        ))}
      </div>
    </section>
  );
}

/** 4. Newly Dropped Collections ("کالکشن‌های جدید") */
export function NewDropsSection() {
  const { addItem, wishlistIds, toggleWishlist, addTryOn } = useProductActions();
  const drops = PRODUCTS.filter((p) => p.isNew).slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <Eyebrow>تازه از راه رسیده</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            کالکشن‌های جدید
          </Heading>
          <Text variant="muted" className="mt-1.5 max-w-lg text-xs sm:text-sm">
            تازه‌رسیده‌های فصل، طراحی‌شده برای استایل، راحتی و ماندگاری طولانی.
          </Text>
        </div>
        <Link href="/shop?sort=newest" className="shrink-0">
          <Button variant="outline" size="sm">
            <span>مشاهده کالکشن‌های بیشتر</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {drops.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            href={`/products/${product.slug}`}
            imageSrc={product.imageSrc}
            category={product.categoryName}
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            rating={product.rating}
            isNew={product.isNew}
            isSale={product.isSale}
            isWishlisted={wishlistIds.includes(product.id)}
            onToggleWishlist={() => toggleWishlist(product.id)}
            onTryOn={() => addTryOn(product.id)}
            onAddToCart={() => addItem(product)}
          />
        ))}
      </div>
    </section>
  );
}

/** 5. Special Offer Banner ("تا ۵۰٪ تخفیف") */
export function OfferBannerSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground px-6 py-12 sm:px-12 sm:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-block text-xs font-semibold tracking-wider text-accent">
            پیشنهاد ویژه فصلی
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold leading-tight">
            تا <span className="text-accent">۵۰٪ تخفیف</span> روی منتخب فصل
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

/** 6. Best Sellers Grid ("پرفروش‌ترین‌ها") */
export function BestSellersSection() {
  const { addItem, wishlistIds, toggleWishlist, addTryOn } = useProductActions();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <Eyebrow>محبوب‌ترین‌ها</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            پرفروش‌ترین‌های استور
          </Heading>
        </div>
        <Link
          href="/shop?sort=popular"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-foreground hover:text-accent transition-colors shrink-0"
        >
          <span>مشاهده همه</span>
          <ArrowLeft className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {bestSellers.map((product) => (
          <ProductCard
            key={product.id}
            title={product.title}
            href={`/products/${product.slug}`}
            imageSrc={product.imageSrc}
            category={product.categoryName}
            price={product.price}
            compareAtPrice={product.compareAtPrice}
            rating={product.rating}
            isNew={product.isNew}
            isSale={product.isSale}
            isWishlisted={wishlistIds.includes(product.id)}
            onToggleWishlist={() => toggleWishlist(product.id)}
            onTryOn={() => addTryOn(product.id)}
            onAddToCart={() => addItem(product)}
          />
        ))}
      </div>
    </section>
  );
}

/** 7. Curated Spotlight 01/06 Showcase */
export function SpotlightSection() {
  const spotlightItems = PRODUCTS.slice(0, 6);
  const [idx, setIdx] = React.useState(0);
  const current = spotlightItems[idx];

  const prev = () => setIdx((i) => (i - 1 + spotlightItems.length) % spotlightItems.length);
  const next = () => setIdx((i) => (i + 1) % spotlightItems.length);

  return (
    <section className="border-y border-border bg-surface-muted/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <Eyebrow>انتخاب ویژه</Eyebrow>
            <Heading as="h2" size="xl" className="mt-1.5">
              خرید کالکشن
            </Heading>
          </div>
          <div className="flex items-center gap-2">
            <IconButton label="قبلی" variant="outline" size="sm" onClick={prev}>
              <ChevronRight className="h-4 w-4" />
            </IconButton>
            <IconButton label="بعدی" variant="outline" size="sm" onClick={next}>
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center rounded-2xl border border-border bg-surface p-5 sm:p-8">
          <div className="md:col-span-5 aspect-[3/4] max-h-[420px] w-full overflow-hidden rounded-xl bg-surface-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.imageSrc}
              alt={current.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="md:col-span-7 flex flex-col items-start gap-4">
            <span className="text-xs font-bold tracking-widest text-accent tabular-nums">
              {toPersianDigits(String(idx + 1).padStart(2, "0"))} /{" "}
              {toPersianDigits(String(spotlightItems.length).padStart(2, "0"))}
            </span>
            <Badge variant="muted">{current.categoryName}</Badge>
            <Heading as="h3" size="xl">
              {current.title}
            </Heading>
            <Text variant="muted" className="max-w-lg">
              {current.description}
            </Text>
            <p className="text-lg font-bold text-foreground tabular-nums">
              {formatToman(current.price)}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={`/products/${current.slug}`}>
                <Button variant="primary">
                  <span>مشاهده محصول</span>
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline">همه محصولات</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 8. A Closer Look ("نگاهی نزدیک‌تر") Two-Up Slider */
export function CloserLookSection() {
  const [pairStart, setPairStart] = React.useState(0);
  const items = PRODUCTS.slice(0, 6);
  const pair = [items[pairStart % items.length], items[(pairStart + 1) % items.length]];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <Eyebrow>در کانون توجه</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            نگاهی <span className="text-accent">نزدیک‌تر</span>
          </Heading>
          <Text variant="muted" className="mt-1 text-xs sm:text-sm">
            هر بار دو قطعه برگزیده، مستقیم از کلکسیون منتخب.
          </Text>
        </div>

        <div className="flex items-center gap-2">
          <IconButton
            label="قبلی"
            variant="outline"
            size="sm"
            onClick={() => setPairStart((s) => (s - 2 + items.length) % items.length)}
          >
            <ChevronRight className="h-4 w-4" />
          </IconButton>
          <IconButton
            label="بعدی"
            variant="outline"
            size="sm"
            onClick={() => setPairStart((s) => (s + 2) % items.length)}
          >
            <ChevronLeft className="h-4 w-4" />
          </IconButton>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {pair.map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.slug}`}
            className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-border bg-surface-muted"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.imageSrc}
              alt={product.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
            />
            <div className="absolute bottom-0 inset-x-0 p-6 text-white flex items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-white/75">
                  {product.categoryName}
                </span>
                <h3 className="mt-1 text-lg sm:text-xl font-bold">{product.title}</h3>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0 border-b border-white/60 pb-0.5">
                مشاهده محصول
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** 9. Customer Reviews ("نظرات واقعی") */
export function ReviewsSection() {
  return (
    <section className="border-t border-border bg-surface-muted/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Eyebrow>تجربه مشتریان ما</Eyebrow>
          <Heading as="h2" size="xl" className="mt-1.5">
            نظرات <span className="text-accent">واقعی</span>
          </Heading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CUSTOMER_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-6 gap-5"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <Quote className="h-5 w-5 text-accent/70" />
                  <RatingBadge rating={review.rating} />
                </div>
                <p className="text-sm text-foreground leading-relaxed">
                  «{review.quote}»
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-border/70">
                <Avatar alt={review.name} size="md" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-foreground">
                    {review.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    خریدار تاییدشده · {review.productTitle}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 10. Discover More Promo Banner */
export function DiscoverPromoSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="rounded-2xl border border-border bg-surface p-8 sm:p-14 text-center flex flex-col items-center">
        <Eyebrow>کشف بیشتر</Eyebrow>
        <Heading as="h2" size="xl" className="mt-2 max-w-lg">
          برترین انتخاب <span className="text-accent">فصل</span>
        </Heading>
        <Text variant="muted" className="mt-3 max-w-md text-xs sm:text-sm">
          تمامی کالکشن‌ها در یک قاب. با فلسفه طراحی، استاندارد کیفیت و داستان استور بیشتر آشنا شوید.
        </Text>
        <Link href="/about" className="mt-6">
          <Button variant="outline" size="md">
            <span>درباره ما بیشتر بدانید</span>
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
