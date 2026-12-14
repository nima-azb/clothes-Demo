"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Badge, IconButton, Modal, cn, toPersianDigits } from "@/design-system";

export interface ProductGalleryProps {
  title: string;
  images: string[];
  isNew?: boolean;
  isSale?: boolean;
}

export function ProductGallery({
  title,
  images,
  isNew = false,
  isSale = false,
}: ProductGalleryProps) {
  const gallery = React.useMemo(
    () => (images.length > 0 ? images : ["/images/products/trench-coat.jpg"]),
    [images]
  );
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [isZoomOpen, setIsZoomOpen] = React.useState(false);

  const activeSrc = gallery[activeIndex] ?? gallery[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div className="flex flex-col gap-4 lg:sticky lg:top-24">
      {/* Main Image Stage */}
      <div className="group relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-border/80 bg-surface-muted shadow-[0_8px_30px_rgba(20,20,19,0.05)] dark:shadow-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={activeSrc}
          alt={`${title} - تصویر ${toPersianDigits(activeIndex + 1)}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-4 start-4 flex flex-col gap-2">
          {isSale && <Badge variant="sale">تخفیف ویژه</Badge>}
          {isNew && <Badge variant="new">جدید</Badge>}
        </div>

        {/* Zoom Button */}
        <div className="absolute top-4 end-4">
          <IconButton
            variant="surface"
            size="sm"
            label="بزرگ‌نمایی تصویر"
            onClick={() => setIsZoomOpen(true)}
            className="backdrop-blur-md bg-surface/85"
          >
            <Expand className="h-4 w-4" />
          </IconButton>
        </div>

        {/* Prev / Next Arrows for multi-image galleries */}
        {gallery.length > 1 && (
          <>
            <div className="absolute inset-y-0 start-3 flex items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <IconButton
                variant="surface"
                size="sm"
                label="تصویر قبلی"
                onClick={handlePrev}
                className="backdrop-blur-md bg-surface/85"
              >
                <ChevronRight className="h-4 w-4" />
              </IconButton>
            </div>
            <div className="absolute inset-y-0 end-3 flex items-center opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <IconButton
                variant="surface"
                size="sm"
                label="تصویر بعدی"
                onClick={handleNext}
                className="backdrop-blur-md bg-surface/85"
              >
                <ChevronLeft className="h-4 w-4" />
              </IconButton>
            </div>

            {/* Image Counter Pill */}
            <div className="pointer-events-none absolute bottom-4 end-4 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-md border border-border/60">
              {toPersianDigits(activeIndex + 1)} / {toPersianDigits(gallery.length)}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {gallery.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {gallery.map((src, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`نمایش تصویر ${toPersianDigits(idx + 1)}`}
                aria-pressed={isActive}
                className={cn(
                  "relative aspect-[3/4] overflow-hidden rounded-2xl border bg-surface-muted transition-all duration-200 cursor-pointer",
                  isActive
                    ? "border-accent ring-2 ring-accent/40"
                    : "border-border/70 opacity-75 hover:opacity-100 hover:border-foreground/40"
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`${title} - بندانگشتی ${toPersianDigits(idx + 1)}`}
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <Modal
        open={isZoomOpen}
        onClose={() => setIsZoomOpen(false)}
        title={title}
        size="lg"
      >
        <div className="relative aspect-[3/4] max-h-[75vh] w-full overflow-hidden rounded-2xl bg-surface-muted mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={activeSrc}
            alt={title}
            className="h-full w-full object-contain"
          />
        </div>
      </Modal>
    </div>
  );
}
