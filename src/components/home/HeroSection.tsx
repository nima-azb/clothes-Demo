"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { Button, cn, formatToman, toPersianDigits } from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import {
  BUNDLE_DISCOUNT_PERCENT,
  LOOKS,
  type LookbookEntry,
  type LookPieceRef,
} from "@/data/looks";
import { useCartStore } from "@/store/useCartStore";
import type { Product } from "@/types/store";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

interface ResolvedPiece extends LookPieceRef {
  product: Product;
}

function resolveLookPieces(look: LookbookEntry): ResolvedPiece[] {
  return look.pieces
    .map((piece) => {
      const product = PRODUCTS.find((p) => p.id === piece.productId);
      return product ? { ...piece, product } : null;
    })
    .filter((p): p is ResolvedPiece => p !== null);
}

/**
 * Interactive Lookbook Runway Hero Section (Persian / RTL).
 * Features a centered 3D-scaled runway carousel with numbered garment hotspots,
 * a quick-shop modal, a synchronized "Wear It" sidebar with 10% whole-look bundle discount,
 * and uninterrupted toast feedback.
 */
export function HeroSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [selectedSizes, setSelectedSizes] = React.useState<
    Record<string, string>
  >({});
  const [addedKeys, setAddedKeys] = React.useState<Record<string, boolean>>({});
  const [bundledLooks, setBundledLooks] = React.useState<
    Record<string, boolean>
  >({});
  const [activePin, setActivePin] = React.useState<ResolvedPiece | null>(null);
  const [toastMessage, setToastMessage] = React.useState<string | null>(null);

  const addItem = useCartStore((s) => s.addItem);
  const addBundle = useCartStore((s) => s.addBundle);
  const openBag = useCartStore((s) => s.openBag);

  const toastTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const dragStartXRef = React.useRef<number | null>(null);

  const activeLook = LOOKS[activeIndex];
  const activePieces = React.useMemo(
    () => resolveLookPieces(activeLook),
    [activeLook],
  );

  const showToast = React.useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  React.useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const getSelectedSize = React.useCallback(
    (product: Product) => {
      return (
        selectedSizes[product.id] || product.sizes[1] || product.sizes[0] || "M"
      );
    },
    [selectedSizes],
  );

  const handleSelectSize = React.useCallback(
    (productId: string, size: string) => {
      setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
    },
    [],
  );

  const handleAddSinglePiece = React.useCallback(
    (product: Product) => {
      const size = getSelectedSize(product);
      const colorLabel = product.colors[0]?.label;
      addItem(product, colorLabel, size, 1, false);
      const stateKey = `${activeLook.id}__${product.id}__${size}`;
      setAddedKeys((prev) => ({ ...prev, [stateKey]: true }));
      showToast(`«${product.title} (${size})» به سبد خرید اضافه شد`);
    },
    [activeLook.id, addItem, getSelectedSize, showToast],
  );

  const handleBagWholeLook = React.useCallback(() => {
    const entries = activePieces.map((piece) => ({
      product: piece.product,
      colorLabel: piece.product.colors[0]?.label,
      size: getSelectedSize(piece.product),
    }));
    addBundle(entries, BUNDLE_DISCOUNT_PERCENT);
    setBundledLooks((prev) => ({ ...prev, [activeLook.id]: true }));
    showToast(
      `کل استایل «${activeLook.title}» با ${toPersianDigits(BUNDLE_DISCOUNT_PERCENT)}٪ تخفیف به سبد خرید اضافه شد`,
    );
  }, [
    activeLook.id,
    activeLook.title,
    activePieces,
    addBundle,
    getSelectedSize,
    showToast,
  ]);

  const goPrev = React.useCallback(() => {
    setActivePin(null);
    setActiveIndex((prev) => (prev - 1 + LOOKS.length) % LOOKS.length);
  }, []);

  const goNext = React.useCallback(() => {
    setActivePin(null);
    setActiveIndex((prev) => (prev + 1) % LOOKS.length);
  }, []);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent) => {
      if (activePin) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goPrev();
      }
    },
    [activePin, goNext, goPrev],
  );

  // Compute circular offset relative to activeIndex (-2, -1, 0, 1, 2)
  const getRelativeOffset = (index: number) => {
    const total = LOOKS.length;
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const originalTotal = activePieces.reduce(
    (sum, p) => sum + p.product.price,
    0,
  );
  const discountedTotal =
    Math.round((originalTotal * (1 - BUNDLE_DISCOUNT_PERCENT / 100)) / 1000) *
    1000;
  const savingsAmount = originalTotal - discountedTotal;
  const isLookBundled = Boolean(bundledLooks[activeLook.id]);

  return (
    <section
      aria-label="لوک‌بوک تعاملی فصل"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="relative border-b border-border bg-background text-foreground outline-none lg:h-[calc(100dvh-4rem)] lg:overflow-hidden"
    >
      <div className="mx-auto flex h-full max-w-[1600px] flex-col lg:flex-row">
        {/* MAIN RUNWAY STAGE (Blends from Section 1's travertine tone into Studio Backdrop) */}
        <div className="relative flex flex-1 min-w-0 min-h-0 flex-col justify-between overflow-hidden px-4 py-4 sm:px-8 sm:py-5 lg:px-10 lg:py-6 text-foreground bg-[linear-gradient(to_bottom,#e3d9c8_0%,#f5f2eb_38%,#eae5da_100%)] dark:bg-[linear-gradient(to_bottom,#171512_0%,#171614_42%,#0f0e0d_100%)]">
          {/* Subtle Studio Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_50%_54%,rgba(255,255,255,0.68)_0%,transparent_72%)] dark:bg-[radial-gradient(ellipse_75%_65%_at_50%_54%,rgba(38,36,33,0.72)_0%,transparent_72%)]"
          />
          {/* Editorial Header */}
          <div className="z-10 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-muted-foreground">
                <span>پاییز و زمستان ۱۴۰۵</span>
                <span aria-hidden="true">·</span>
                <span className="text-accent">لوک‌بوک زنانه و مردانه</span>
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl xl:text-4xl font-light tracking-tight leading-[1.18] text-foreground">
                فصل را، <span className="font-extrabold">استایل به استایل</span>{" "}
                ببینید.
              </h2>
            </div>

            <div className="max-w-xs text-[11px] sm:text-xs leading-relaxed text-muted-foreground">
              <p>
                روی شماره‌های هر استایل کلیک کنید یا کل استایل را با{" "}
                <span className="font-semibold text-foreground">
                  {toPersianDigits(BUNDLE_DISCOUNT_PERCENT)}٪ تخفیف
                </span>{" "}
                یکجا به سبد اضافه کنید.
              </p>
            </div>
          </div>

          {/* Runway Carousel — Models glide directly over the unified studio backdrop */}
          <div
            className="relative my-2 flex h-[380px] sm:h-[430px] lg:h-auto lg:flex-1 lg:min-h-0 items-center justify-center select-none touch-pan-y"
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
            {/* Subtle Studio Floor Horizon Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-4 h-px bg-gradient-to-r from-transparent via-foreground/15 to-transparent"
            />

            {LOOKS.map((look, idx) => {
              const offset = getRelativeOffset(idx);
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              if (absOffset > 2) return null;

              const translateXPercent = offset * -82;
              const scale = isActive ? 1 : absOffset === 1 ? 0.74 : 0.56;
              const opacity = isActive ? 1 : absOffset === 1 ? 0.62 : 0.28;
              const zIndex = isActive ? 30 : absOffset === 1 ? 20 : 10;

              return (
                <motion.div
                  key={look.id}
                  initial={false}
                  animate={{
                    x: `${translateXPercent}%`,
                    scale,
                    opacity,
                  }}
                  transition={{ duration: 0.55, ease: LUXURY_EASE }}
                  style={{ zIndex }}
                  onClick={() => {
                    if (!isActive) {
                      setActivePin(null);
                      setActiveIndex(idx);
                    }
                  }}
                  className={cn(
                    "absolute flex h-full max-h-[540px] aspect-[3/4] items-center justify-center",
                    !isActive && "cursor-pointer hover:opacity-85",
                  )}
                >
                  <div className="relative h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={look.imageSrc}
                      alt={`استایل ${look.number} - ${look.title}`}
                      draggable={false}
                      className="h-full w-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.16)] select-none"
                    />

                    {/* Numbered Interactive Garment Pins (Active Look Only) */}
                    {isActive &&
                      activePieces.map((piece) => (
                        <button
                          key={`${look.id}-${piece.pinNumber}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePin(piece);
                          }}
                          aria-label={`مشاهده ${piece.product.title}`}
                          style={{
                            left: `${piece.x}%`,
                            top: `${piece.y}%`,
                          }}
                          className="group absolute -translate-x-1/2 -translate-y-1/2 z-20 focus:outline-none"
                        >
                          {/* Pulse halo */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -m-1 rounded-full bg-neutral-900/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:animate-ping"
                          />
                          {/* Numbered badge */}
                          <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/90 bg-neutral-900/90 text-xs font-bold text-white shadow-md backdrop-blur-sm transition-transform duration-200 group-hover:scale-115 group-hover:bg-[#9a7b4f]">
                            {toPersianDigits(piece.pinNumber)}
                          </span>

                          {/* Hover Quick Label Pill */}
                          <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-neutral-200 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-neutral-900 shadow-lg backdrop-blur-md group-hover:flex items-center gap-1.5">
                            <span className="text-neutral-500">
                              {piece.layerLabel}:
                            </span>
                            <span>{piece.product.title}</span>
                          </span>
                        </button>
                      ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom Runway Controls & Active Look Label */}
          <div className="z-10 flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-3">
            <div className="flex items-baseline gap-3">
              <span className="text-xl sm:text-2xl font-light tracking-tight text-muted-foreground tabular-nums">
                {activeLook.number}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm sm:text-base font-semibold text-foreground">
                    {activeLook.title}
                  </p>
                  <span className="rounded-full bg-foreground/8 px-2 py-0.5 text-[10px] font-semibold text-foreground/80">
                    {activeLook.genderLabel}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  لوک {activeLook.number} از {toPersianDigits(LOOKS.length)} ·{" "}
                  {activeLook.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Pagination Dots */}
              <div className="hidden sm:flex items-center gap-1.5">
                {LOOKS.map((look, idx) => (
                  <button
                    key={look.id}
                    type="button"
                    aria-label={`رفتن به استایل ${look.number}`}
                    onClick={() => {
                      setActivePin(null);
                      setActiveIndex(idx);
                    }}
                    className={cn(
                      "h-2 rounded-full transition-all duration-300",
                      idx === activeIndex
                        ? "w-6 bg-foreground"
                        : "w-2 bg-foreground/20 hover:bg-foreground/45",
                    )}
                  />
                ))}
              </div>

              {/* Prev / Next Arrow Buttons */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="استایل قبلی"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/85 text-foreground transition-colors hover:bg-surface"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="استایل بعدی"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/85 text-foreground transition-colors hover:bg-surface"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT/END SIDEBAR: "WEAR IT" (پوشیدن این استایل) */}
        <aside className="flex w-full shrink-0 flex-col justify-between border-t border-border bg-surface lg:h-full lg:min-h-0 lg:w-[390px] xl:w-[420px] lg:border-t-0 lg:border-s">
          {/* Sidebar Header */}
          <div className="shrink-0 border-b border-border px-5 py-3.5 sm:px-6">
            <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider text-muted-foreground">
              <span>پوشیدن این استایل · {activeLook.genderLabel}</span>
              <span>{toPersianDigits(activePieces.length)} آیتم</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="text-base font-light text-muted-foreground tabular-nums">
                {activeLook.number}
              </span>
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                {activeLook.title}
              </h2>
            </div>
          </div>

          {/* Pieces List */}
          <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-border/70 px-5 sm:px-6">
            {activePieces.map((piece) => {
              const { product } = piece;
              const currentSize = getSelectedSize(product);
              const stateKey = `${activeLook.id}__${product.id}__${currentSize}`;
              const isAdded = Boolean(addedKeys[stateKey]);

              return (
                <div key={product.id} className="py-2.5 sm:py-3">
                  <div className="flex items-start gap-3">
                    {/* Thumbnail with pin badge */}
                    <button
                      type="button"
                      onClick={() => setActivePin(piece)}
                      className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-muted transition-transform hover:scale-105"
                      aria-label={`جزئیات ${product.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.imageSrc}
                        alt={product.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900/85 text-[10px] font-bold text-white">
                        {toPersianDigits(piece.pinNumber)}
                      </span>
                    </button>

                    {/* Info & Actions */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-semibold text-muted-foreground">
                            {piece.layerLabel} · {product.colors[0]?.label}
                          </p>
                          <button
                            type="button"
                            onClick={() => setActivePin(piece)}
                            className="mt-0.5 truncate text-start text-xs font-semibold text-foreground hover:text-accent transition-colors block max-w-full"
                          >
                            {product.title}
                          </button>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-foreground tabular-nums">
                          {formatToman(product.price)}
                        </span>
                      </div>

                      {/* Size pills + Add button */}
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {product.sizes.map((size) => {
                            const active = currentSize === size;
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() =>
                                  handleSelectSize(product.id, size)
                                }
                                className={cn(
                                  "min-w-[24px] rounded px-1.5 py-0.5 text-[10px] font-medium transition-colors border",
                                  active
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border bg-transparent text-muted-foreground hover:border-foreground/40 hover:text-foreground",
                                )}
                              >
                                {size}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddSinglePiece(product)}
                          className={cn(
                            "shrink-0 inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-all",
                            isAdded
                              ? "border-success/40 bg-success/10 text-success"
                              : "border-foreground/25 bg-surface text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
                          )}
                        >
                          {isAdded ? (
                            <>
                              <Check className="h-3 w-3" />
                              <span>اضافه شد</span>
                            </>
                          ) : (
                            <span>افزودن</span>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Whole-Look Bundle Box (10% Discount) */}
          <div className="border-t border-border bg-surface-muted/50 px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 font-semibold text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>
                  کل این استایل ({toPersianDigits(BUNDLE_DISCOUNT_PERCENT)}٪
                  تخفیف پک)
                </span>
              </div>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                {formatToman(savingsAmount)} سود شما
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-xs text-muted-foreground line-through tabular-nums">
                {formatToman(originalTotal)}
              </span>
              <span className="text-base sm:text-lg font-bold text-foreground tabular-nums">
                {formatToman(discountedTotal)}
              </span>
            </div>

            <Button
              size="lg"
              onClick={handleBagWholeLook}
              className={cn(
                "mt-3.5 w-full rounded-full font-semibold transition-all",
                isLookBundled
                  ? "bg-success text-white hover:opacity-95"
                  : "bg-primary text-primary-foreground hover:opacity-90",
              )}
            >
              {isLookBundled ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>
                    کل {toPersianDigits(activePieces.length)} آیتم اضافه شد
                  </span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>
                    افزودن کل {toPersianDigits(activePieces.length)} آیتم به سبد
                    خرید
                  </span>
                </>
              )}
            </Button>
          </div>
        </aside>
      </div>

      {/* QUICK-SHOP MODAL ON PIN CLICK */}
      <AnimatePresence>
        {activePin && (
          <QuickShopPinModal
            piece={activePin}
            look={activeLook}
            selectedSize={getSelectedSize(activePin.product)}
            onSelectSize={(size) =>
              handleSelectSize(activePin.product.id, size)
            }
            isAdded={Boolean(
              addedKeys[
                `${activeLook.id}__${activePin.product.id}__${getSelectedSize(
                  activePin.product,
                )}`
              ],
            )}
            onAddToBag={() => handleAddSinglePiece(activePin.product)}
            onClose={() => setActivePin(null)}
          />
        )}
      </AnimatePresence>

      {/* UNINTERRUPTED FLOATING TOAST NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: LUXURY_EASE }}
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-full border border-border bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-2xl"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success text-white">
              <Check className="h-3 w-3" />
            </span>
            <span className="whitespace-nowrap">{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                openBag();
              }}
              className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/25 transition-colors"
            >
              مشاهده سبد
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface QuickShopPinModalProps {
  piece: ResolvedPiece;
  look: LookbookEntry;
  selectedSize: string;
  onSelectSize: (size: string) => void;
  isAdded: boolean;
  onAddToBag: () => void;
  onClose: () => void;
}

function QuickShopPinModal({
  piece,
  look,
  selectedSize,
  onSelectSize,
  isAdded,
  onAddToBag,
  onClose,
}: QuickShopPinModalProps) {
  const { product } = piece;

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 8 }}
        transition={{ duration: 0.25, ease: LUXURY_EASE }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={product.title}
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface text-foreground shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="بستن"
          className="absolute top-3.5 left-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface/90 text-foreground hover:bg-surface-muted transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Product Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageSrc}
            alt={product.title}
            className="h-full w-full object-cover"
          />
          <span className="absolute top-3.5 right-3.5 rounded-full bg-neutral-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            پین {toPersianDigits(piece.pinNumber)} · {piece.layerLabel}
          </span>
        </div>

        {/* Product Details */}
        <div className="p-5 sm:p-6">
          <div className="flex items-center justify-between text-[11px] font-semibold text-muted-foreground">
            <span>
              استایل {look.number} · {look.title}
            </span>
            <Link
              href={`/products/${product.slug}`}
              className="text-accent hover:underline"
            >
              صفحه کامل محصول
            </Link>
          </div>

          <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-foreground">
            {product.title}
          </h3>

          <div className="mt-1.5 flex items-baseline gap-2.5">
            <span className="text-base font-bold text-foreground tabular-nums">
              {formatToman(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through tabular-nums">
                {formatToman(product.compareAtPrice)}
              </span>
            )}
          </div>

          {product.colors[0] && (
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span
                className="h-3.5 w-3.5 rounded-full border border-border"
                style={{ backgroundColor: product.colors[0].hex }}
              />
              <span>رنگ: {product.colors[0].label}</span>
            </div>
          )}

          {/* Size Selector */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold text-muted-foreground mb-2">
              انتخاب سایز
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onSelectSize(size)}
                    className={cn(
                      "min-w-[42px] rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-surface text-foreground hover:border-foreground/40",
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          <Button
            size="lg"
            onClick={onAddToBag}
            className={cn(
              "mt-5 w-full rounded-full font-semibold transition-all",
              isAdded
                ? "bg-success text-white hover:opacity-95"
                : "bg-primary text-primary-foreground hover:opacity-90",
            )}
          >
            {isAdded ? (
              <>
                <Check className="h-4 w-4" />
                <span>به سبد خرید اضافه شد</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>افزودن به سبد خرید — {formatToman(product.price)}</span>
              </>
            )}
          </Button>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            کل این استایل را با{" "}
            <span className="font-semibold text-foreground">
              {toPersianDigits(BUNDLE_DISCOUNT_PERCENT)}٪ تخفیف
            </span>{" "}
            از ستون کنار صفحه اضافه کنید.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
