"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  Trash2,
  User,
} from "lucide-react";
import {
  Badge,
  Button,
  Drawer,
  EmptyState,
  IconButton,
  Input,
  Modal,
  QuantityStepper,
  cn,
  formatToman,
  toPersianDigits,
} from "@/design-system";
import { FREE_SHIPPING_THRESHOLD, PRODUCTS } from "@/data/catalog";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";

type DropdownKey = "shop" | "new" | "sale" | null;

const SHOP_LINKS = [
  { label: "همه محصولات", href: "/shop" },
  { label: "جدیدترین‌ها", href: "/shop?sort=newest" },
  { label: "پرفروش‌ترین‌ها", href: "/shop?sort=popular" },
  { label: "تخفیف‌دارها", href: "/shop?sale=true" },
  { label: "منتخب استور", href: "/shop?featured=true" },
];

const CATEGORY_LINKS = [
  { label: "کت و پالتو", href: "/shop?category=jackets-outerwear" },
  { label: "پیراهن و شومیز", href: "/shop?category=shirts" },
  { label: "هودی و بافت", href: "/shop?category=hoodies-sweatshirts" },
  { label: "کفش و بوت", href: "/shop?category=shoes-sneakers" },
  { label: "کالکشن چرم", href: "/shop?category=leather-collection" },
  { label: "منتخب فصل", href: "/shop?category=seasonal-edit" },
];

const EXPLORE_LINKS = [
  { label: "سوالات متداول", href: "/faq" },
  { label: "پیگیری سفارش", href: "/track-order" },
  { label: "تماس با ما", href: "/contact" },
  { label: "درباره ما", href: "/about" },
];

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

/**
 * Sticky glassy storefront header that transitions from translucent to frosted surface on scroll.
 * Includes RTL mega-dropdowns, Ctrl+K search modal, theme toggle, account menu, and live bag drawer.
 */
export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [activeDropdown, setActiveDropdown] = React.useState<DropdownKey>(null);
  const [accountOpen, setAccountOpen] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");

  const {
    items: cartItems,
    isOpen: bagOpen,
    openBag,
    closeBag,
    updateQuantity,
    removeItem,
  } = useCartStore();

  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const accountRef = React.useRef<HTMLDivElement>(null);

  const isDark = React.useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );

  // Track scroll position for glassy -> solid frosted transition
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Ctrl+K / Cmd+K shortcut for search modal
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close account dropdown on outside click
  React.useEffect(() => {
    if (!accountOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (
        accountRef.current &&
        !accountRef.current.contains(e.target as Node)
      ) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [accountOpen]);

  const toggleTheme = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const filteredSuggestions = React.useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (item) =>
        item.title.includes(q) ||
        item.categoryName.includes(q) ||
        item.description.includes(q),
    );
  }, [searchQuery]);

  return (
    <>
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className="fixed top-0 inset-x-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none"
      >
        <div
          className={cn(
            "pointer-events-auto relative mx-auto max-w-5xl rounded-full transition-all duration-300",
            scrolled || activeDropdown
              ? "bg-[#ede4d5]/90 dark:bg-surface-muted/90 backdrop-blur-xl border border-accent/25 shadow-lg shadow-black/5 dark:shadow-black/30"
              : "bg-surface/25 backdrop-blur-xl border border-white/40 dark:border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.08)]",
          )}
        >
          <div className="flex h-12 sm:h-14 items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6">
            {/* Start (Right in RTL): Mobile Menu + Primary Nav */}
            <div className="flex items-center gap-1 sm:gap-2 lg:gap-6">
              <IconButton
                label="باز کردن منو"
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </IconButton>

              <nav
                aria-label="منوی اصلی"
                className="hidden lg:flex items-center gap-6"
              >
                <Link
                  href="/"
                  className="text-xs font-semibold tracking-wide text-foreground/85 hover:text-foreground transition-colors"
                >
                  خانه
                </Link>

                <button
                  type="button"
                  onMouseEnter={() => setActiveDropdown("shop")}
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === "shop" ? null : "shop",
                    )
                  }
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-semibold tracking-wide transition-colors cursor-pointer",
                    activeDropdown === "shop"
                      ? "text-accent"
                      : "text-foreground/85 hover:text-foreground",
                  )}
                >
                  <span>فروشگاه</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      activeDropdown === "shop" && "rotate-180",
                    )}
                  />
                </button>

                <button
                  type="button"
                  onMouseEnter={() => setActiveDropdown(null)}
                  onClick={() => {
                    setActiveDropdown(null);
                    useTryOnStore.getState().open();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold tracking-wide text-foreground/85 hover:text-foreground transition-colors cursor-pointer"
                >
                  <span>اتاق پرو</span>
                </button>

                <button
                  type="button"
                  onMouseEnter={() => setActiveDropdown("sale")}
                  onClick={() =>
                    setActiveDropdown((prev) =>
                      prev === "sale" ? null : "sale",
                    )
                  }
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-semibold tracking-wide transition-colors cursor-pointer",
                    activeDropdown === "sale"
                      ? "text-sale"
                      : "text-sale/90 hover:text-sale",
                  )}
                >
                  <span>تخفیف‌ها</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      activeDropdown === "sale" && "rotate-180",
                    )}
                  />
                </button>
              </nav>
            </div>

            {/* Center: Brand Wordmark */}
            <Link
              href="/"
              className="text-base sm:text-xl font-extrabold tracking-[0.16em] sm:tracking-[0.2em] text-foreground select-none"
            >
              STORE
            </Link>

            {/* End (Left in RTL): Utility Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Search Button */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="جستجو"
                className="hidden sm:inline-flex items-center gap-2 h-9 px-3 rounded-full border border-border/70 bg-surface/60 text-xs text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors cursor-pointer"
              >
                <Search className="h-3.5 w-3.5" />
                <span>جستجو</span>
                <kbd className="hidden md:inline-block rounded bg-surface-muted px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground"></kbd>
              </button>
              <IconButton
                label="جستجو"
                variant="ghost"
                size="sm"
                className="sm:hidden"
                onClick={() => setSearchOpen(true)}
              >
                <Search className="h-4 w-4" />
              </IconButton>

              {/* Theme Toggle */}
              <IconButton
                label={isDark ? "حالت روشن" : "حالت تاریک"}
                variant="ghost"
                size="sm"
                onClick={toggleTheme}
              >
                {isDark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </IconButton>

              {/* Account Menu */}
              <div ref={accountRef} className="relative">
                <IconButton
                  label="حساب کاربری"
                  variant="ghost"
                  size="sm"
                  onClick={() => setAccountOpen((prev) => !prev)}
                >
                  <User className="h-4 w-4" />
                </IconButton>

                {accountOpen && (
                  <div className="absolute end-0 mt-2 w-48 rounded-lg border border-border bg-surface p-1.5 shadow-xl z-50">
                    <Link
                      href="/login"
                      onClick={() => setAccountOpen(false)}
                      className="block rounded-md px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-muted transition-colors"
                    >
                      ورود به حساب
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setAccountOpen(false)}
                      className="block rounded-md px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-muted transition-colors"
                    >
                      ایجاد حساب کاربری
                    </Link>
                    <div className="my-1 border-t border-border" />
                    <Link
                      href="/account/wishlist"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-surface-muted transition-colors"
                    >
                      <span>علاقه‌مندی‌ها</span>
                      <Heart className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Bag Drawer Trigger */}
              <div className="relative">
                <IconButton
                  label="سبد خرید"
                  variant="ghost"
                  size="sm"
                  onClick={openBag}
                >
                  <ShoppingBag className="h-4 w-4" />
                </IconButton>
                <span className="pointer-events-none absolute -top-0.5 -end-0.5 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground tabular-nums">
                  {toPersianDigits(totalCount)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mega-Dropdown Panel (Overlays without shifting layout) */}
        {activeDropdown && (
          <div className="pointer-events-auto hidden lg:block absolute top-full inset-x-3 sm:inset-x-6 z-40 mt-2">
            <div className="mx-auto grid max-w-5xl grid-cols-12 gap-8 rounded-3xl border border-border/80 bg-surface/95 backdrop-blur-xl px-8 py-7 shadow-2xl">
              <div className="col-span-3 flex flex-col gap-3">
                <h3 className="text-[11px] font-bold tracking-wider text-muted-foreground">
                  {activeDropdown === "sale" ? "فروش ویژه" : "فروشگاه"}
                </h3>
                <ul className="flex flex-col gap-2">
                  {SHOP_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setActiveDropdown(null)}
                        className="text-sm text-foreground/85 hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {activeDropdown === "shop" && (
                <div className="col-span-3 flex flex-col gap-3">
                  <h3 className="text-[11px] font-bold tracking-wider text-muted-foreground">
                    دسته‌بندی‌ها
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {CATEGORY_LINKS.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setActiveDropdown(null)}
                          className="text-sm text-foreground/85 hover:text-accent transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="col-span-3 flex flex-col gap-3">
                <h3 className="text-[11px] font-bold tracking-wider text-muted-foreground">
                  راهنما و کاوش
                </h3>
                <ul className="flex flex-col gap-2">
                  {EXPLORE_LINKS.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setActiveDropdown(null)}
                        className="text-sm text-foreground/85 hover:text-accent transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Promo Card */}
              <div
                className={cn(
                  "flex flex-col justify-between rounded-xl border border-border bg-surface-muted p-5",
                  activeDropdown === "shop" ? "col-span-3" : "col-span-6",
                )}
              >
                <div>
                  <Badge
                    variant={activeDropdown === "sale" ? "sale" : "accent"}
                  >
                    {activeDropdown === "sale" ? "حراج فصلی" : "کالکشن ۱۴۰۵"}
                  </Badge>
                  <p className="mt-3 text-base font-bold text-foreground">
                    {activeDropdown === "sale"
                      ? "تا ۴۰٪ تخفیف روی منتخب فصل"
                      : activeDropdown === "new"
                        ? "تازه‌رسیده‌های بهاره"
                        : "کالکشن منتخب بهار ۱۴۰۵"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    قطعه‌های دست‌چین‌شده با برش مدرن و پارچه‌های طبیعی.
                  </p>
                </div>
                <Link
                  href={
                    activeDropdown === "sale"
                      ? "/shop?sale=true"
                      : "/shop?sort=newest"
                  }
                  onClick={() => setActiveDropdown(null)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-foreground hover:text-accent transition-colors"
                >
                  <span>مشاهده همه</span>
                  <ArrowLeft className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Command-Style Search Modal */}
      <Modal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        title="جستجو در فروشگاه"
        size="lg"
      >
        <div className="flex flex-col gap-4">
          <Input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="نام محصول، رنگ یا دسته‌بندی را بنویسید..."
            startIcon={<Search className="h-4 w-4" />}
          />

          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {searchQuery.trim() ? "نتایج جستجو" : "تازه‌ترین محصولات"}
            </span>
            <span className="tabular-nums">
              {toPersianDigits(filteredSuggestions.length)} مورد
            </span>
          </div>

          {filteredSuggestions.length === 0 ? (
            <EmptyState
              icon={<Search className="h-5 w-5" />}
              title="موردی پیدا نشد"
              description="عبارت دیگری مثل «کت»، «پیراهن» یا «هودی» را امتحان کنید."
            />
          ) : (
            <ul className="divide-y divide-border rounded-lg border border-border overflow-hidden">
              {filteredSuggestions.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-surface-muted transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="h-11 w-9 rounded object-cover bg-surface-muted shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.categoryName}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-foreground tabular-nums shrink-0">
                      {formatToman(item.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Modal>

      {/* Slide-Over Bag Drawer */}
      <Drawer
        open={bagOpen}
        onClose={closeBag}
        title="سبد خرید شما"
        side="end"
        footer={
          cartItems.length > 0 ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">جمع کل</span>
                <span className="font-bold text-foreground tabular-nums">
                  {formatToman(subtotal)}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground">
                {freeShippingRemaining === 0
                  ? "تبریک! ارسال سفارش شما رایگان است."
                  : `${formatToman(freeShippingRemaining)} تا ارسال رایگان باقی مانده است.`}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Link href="/cart" onClick={closeBag}>
                  <Button variant="outline" fullWidth>
                    مشاهده سبد
                  </Button>
                </Link>
                <Link href="/checkout" onClick={closeBag}>
                  <Button variant="primary" fullWidth>
                    تکمیل خرید
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <Link href="/shop" onClick={closeBag}>
              <Button variant="primary" fullWidth>
                مشاهده فروشگاه
              </Button>
            </Link>
          )
        }
      >
        {cartItems.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-5 w-5" />}
            title="سبد خرید شما خالی است"
            description="محصولاتی که به سبد اضافه کنید اینجا نمایش داده می‌شوند."
          />
        ) : (
          <ul className="flex flex-col gap-3">
            {cartItems.map((item) => (
              <li
                key={item.key}
                className="flex gap-3 rounded-lg border border-border bg-surface p-3"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  className="h-20 w-16 rounded-md object-cover bg-surface-muted shrink-0"
                />
                <div className="flex flex-1 flex-col justify-between min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={closeBag}
                        className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1 hover:text-accent"
                      >
                        {item.title}
                      </Link>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {item.colorLabel} · سایز {item.size}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`حذف ${item.title}`}
                      onClick={() => removeItem(item.key)}
                      className="text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-2">
                    <QuantityStepper
                      size="sm"
                      value={item.quantity}
                      onChange={(q) => updateQuantity(item.key, q)}
                    />
                    <span className="text-xs font-semibold tabular-nums">
                      {formatToman(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Drawer>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        title="منوی فروشگاه"
        side="start"
      >
        <nav className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-semibold text-foreground border-b border-border"
            >
              خانه
            </Link>
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-semibold text-foreground border-b border-border"
            >
              فروشگاه
            </Link>
            <Link
              href="/shop?sort=newest"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-semibold text-foreground border-b border-border"
            >
              جدیدترین‌ها
            </Link>
            <Link
              href="/shop?sale=true"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-semibold text-sale border-b border-border"
            >
              تخفیف‌ها
            </Link>
            <Link
              href="/categories"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm font-semibold text-foreground border-b border-border"
            >
              دسته‌بندی‌ها
            </Link>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-muted-foreground">
              راهنما
            </span>
            {EXPLORE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </Drawer>
    </>
  );
}
