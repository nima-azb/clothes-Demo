"use client";

import * as React from "react";
import {
  Check,
  Heart,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Truck,
} from "lucide-react";
import {
  Accordion,
  Badge,
  Button,
  Divider,
  Eyebrow,
  Heading,
  Modal,
  PriceDisplay,
  QuantityStepper,
  RatingBadge,
  Swatch,
  Text,
  cn,
  toPersianDigits,
} from "@/design-system";
import { useCartStore } from "@/store/useCartStore";
import { useTryOnStore } from "@/store/useTryOnStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import type { Product } from "@/types/store";

export interface ProductInfoPanelProps {
  product: Product;
}

export function ProductInfoPanel({ product }: ProductInfoPanelProps) {
  const [selectedColor, setSelectedColor] = React.useState(
    product.colors[0]?.value ?? ""
  );
  const [selectedSize, setSelectedSize] = React.useState(
    product.sizes[0] ?? "M"
  );
  const [quantity, setQuantity] = React.useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = React.useState(false);
  const [addedFeedback, setAddedFeedback] = React.useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const wishlistIds = useWishlistStore((s) => s.ids);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addTryOnProduct = useTryOnStore((s) => s.addProduct);

  const isWishlisted = wishlistIds.includes(product.id);
  const activeColorObj =
    product.colors.find((c) => c.value === selectedColor) ?? product.colors[0];

  const handleAddToCart = () => {
    addItem(product, activeColorObj?.label, selectedSize, quantity, true);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const accordionItems = [
    {
      id: "specs",
      title: "جنس، بافت و تن‌خور",
      content: (
        <div className="space-y-2.5 text-sm leading-7 text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">جنس پارچه: </span>
            {product.material}
          </p>
          <p>
            <span className="font-semibold text-foreground">فرم و برش: </span>
            {product.fit}
          </p>
          <p>
            <span className="font-semibold text-foreground">کد محصول: </span>
            <span dir="ltr" className="inline-block font-mono text-xs">
              {product.sku}
            </span>
          </p>
        </div>
      ),
    },
    {
      id: "care",
      title: "راهنمای شست‌وشو و نگهداری",
      content: (
        <ul className="space-y-1.5 text-sm leading-7 text-muted-foreground list-disc ps-5">
          {product.careInstructions.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      ),
    },
    {
      id: "shipping",
      title: "ارسال و شرایط تعویض",
      content: (
        <p className="text-sm leading-7 text-muted-foreground">
          {product.deliveryNote}
        </p>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header Meta */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Eyebrow className="text-accent">{product.categoryName}</Eyebrow>
          <span
            dir="ltr"
            className="rounded-full border border-border bg-surface-muted px-3 py-0.5 text-[11px] font-medium tracking-wider text-muted-foreground"
          >
            {product.sku}
          </span>
        </div>

        <Heading as="h1" className="text-2xl sm:text-3xl lg:text-4xl">
          {product.title}
        </Heading>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <RatingBadge
            rating={product.rating}
            reviewCount={product.reviewCount}
          />
          <span className="text-border">|</span>
          {product.stock <= 5 ? (
            <Badge variant="sale">
              تنها {toPersianDigits(product.stock)} عدد در انبار باقی‌مانده
            </Badge>
          ) : (
            <Badge variant="accent">موجود و آماده ارسال</Badge>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="rounded-2xl border border-border/70 bg-surface p-4 sm:p-5">
        <PriceDisplay
          price={product.price}
          compareAtPrice={product.compareAtPrice}
          size="lg"
        />
      </div>

      {/* Description */}
      <Text className="text-base leading-8 text-muted-foreground">
        {product.description}
      </Text>

      <Divider />

      {/* Color Selector */}
      {product.colors.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-foreground">
              رنگ انتخابی:{" "}
              <span className="text-accent font-semibold">
                {activeColorObj?.label}
              </span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {product.colors.map((color) => (
              <Swatch
                key={color.value}
                colorHex={color.hex}
                label={color.label}
                selected={selectedColor === color.value}
                onClick={() => setSelectedColor(color.value)}
                size="md"
              />
            ))}
          </div>
        </div>
      )}

      {/* Size Selector */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-foreground">
            سایز:{" "}
            <span className="text-accent font-semibold">{selectedSize}</span>
          </span>
          {product.sizeGuide && product.sizeGuide.length > 0 && (
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5" />
              راهنمای سایز
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {product.sizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                aria-pressed={isSelected}
                className={cn(
                  "min-w-[3.25rem] rounded-xl border px-4 py-2.5 text-sm font-medium transition-all cursor-pointer",
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground shadow-sm"
                    : "border-border bg-surface text-foreground hover:border-foreground/50"
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & Primary Actions */}
      <div className="space-y-3 pt-2">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            min={1}
            max={product.stock}
          />
          <Button
            variant="primary"
            size="lg"
            onClick={handleAddToCart}
            className="flex-1 gap-2"
          >
            {addedFeedback ? (
              <>
                <Check className="h-4 w-4" />
                به سبد خرید اضافه شد
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                افزودن به سبد خرید
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="md"
            onClick={() => addTryOnProduct(product.id)}
            className="gap-2"
          >
            <Shirt className="h-4 w-4 text-accent" />
            پرو مجازی هوشمند
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => toggleWishlist(product.id)}
            className="gap-2"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors",
                isWishlisted ? "fill-sale text-sale" : "text-foreground"
              )}
            />
            {isWishlisted ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          </Button>
        </div>
      </div>

      {/* Key Highlights */}
      {product.highlights.length > 0 && (
        <div className="rounded-2xl border border-border/70 bg-surface-muted/60 p-4 sm:p-5 space-y-2.5">
          <p className="text-xs font-semibold tracking-wide text-foreground">
            ویژگی‌های شاخص محصول
          </p>
          <ul className="space-y-2">
            {product.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <Check className="h-4 w-4 shrink-0 text-accent mt-0.5" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Trust Strip */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-border/70 bg-surface p-3 text-center">
          <Truck className="h-4 w-4 text-accent" />
          <span className="text-[11px] font-medium text-foreground">
            ارسال اکسپرس
          </span>
        </div>
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-border/70 bg-surface p-3 text-center">
          <RotateCcw className="h-4 w-4 text-accent" />
          <span className="text-[11px] font-medium text-foreground">
            ۷ روز ضمانت تعویض
          </span>
        </div>
        <div className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-border/70 bg-surface p-3 text-center">
          <ShieldCheck className="h-4 w-4 text-accent" />
          <span className="text-[11px] font-medium text-foreground">
            ضمانت اصالت
          </span>
        </div>
      </div>

      {/* Details Accordion */}
      <Accordion items={accordionItems} defaultOpenIds={["specs"]} />

      {/* Size Guide Modal */}
      {product.sizeGuide && product.sizeGuide.length > 0 && (
        <Modal
          open={isSizeGuideOpen}
          onClose={() => setIsSizeGuideOpen(false)}
          title={`راهنمای سایز — ${product.title}`}
          size="md"
        >
          <div className="space-y-4">
            <Text className="text-sm text-muted-foreground">
              تمامی اندازه‌ها بر حسب سانتی‌متر و مربوط به ابعاد استاندارد لباس
              است.
            </Text>
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full text-sm text-start">
                <thead className="bg-surface-muted text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-start">سایز</th>
                    {product.sizeGuide[0]?.chest && (
                      <th className="px-4 py-3 font-semibold text-start">
                        دور سینه
                      </th>
                    )}
                    {product.sizeGuide[0]?.waist && (
                      <th className="px-4 py-3 font-semibold text-start">
                        دور کمر
                      </th>
                    )}
                    {product.sizeGuide[0]?.length && (
                      <th className="px-4 py-3 font-semibold text-start">قد</th>
                    )}
                    {product.sizeGuide[0]?.footLength && (
                      <th className="px-4 py-3 font-semibold text-start">
                        طول کف پا
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-surface">
                  {product.sizeGuide.map((row) => (
                    <tr key={row.size}>
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {row.size}
                      </td>
                      {row.chest && (
                        <td className="px-4 py-3 text-muted-foreground">
                          {row.chest}
                        </td>
                      )}
                      {row.waist && (
                        <td className="px-4 py-3 text-muted-foreground">
                          {row.waist}
                        </td>
                      )}
                      {row.length && (
                        <td className="px-4 py-3 text-muted-foreground">
                          {row.length}
                        </td>
                      )}
                      {row.footLength && (
                        <td className="px-4 py-3 text-muted-foreground">
                          {row.footLength}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
