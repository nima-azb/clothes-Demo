"use client";

import * as React from "react";
import { KeyRound, Shirt, Sparkles, Trash2, Upload, X } from "lucide-react";
import {
  AlertBanner,
  Badge,
  Button,
  Drawer,
  Input,
  Modal,
  Text,
  toPersianDigits,
} from "@/design-system";
import { PRODUCTS } from "@/data/catalog";
import { useTryOnStore } from "@/store/useTryOnStore";

/**
 * Floating "Fitting Room" (اتاق پرو هوشمند) launcher + interactive drawer
 * matching the reference storefront's AI virtual try-on experience.
 */
export function FittingRoom() {
  const {
    isOpen,
    open,
    close,
    selectedIds,
    removeProduct,
    clearAll,
    uploadedPhoto,
    setUploadedPhoto,
    apiKey,
    setApiKey,
    isGenerating,
    hasGeneratedLook,
    generateDemoLook,
  } = useTryOnStore();

  const [keyModalOpen, setKeyModalOpen] = React.useState(false);
  const [keyInput, setKeyInput] = React.useState(apiKey);
  const [uploadError, setUploadError] = React.useState("");
  const fileRef = React.useRef<HTMLInputElement>(null);

  const selectedProducts = React.useMemo(
    () => PRODUCTS.filter((p) => selectedIds.includes(p.id)),
    [selectedIds]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setUploadError("فقط فایل‌های تصویری (JPG، PNG یا WebP) مجاز هستند.");
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setUploadError("حجم تصویر نباید بیشتر از ۱۲ مگابایت باشد.");
      return;
    }
    setUploadError("");
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUploadedPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={open}
        aria-label="باز کردن اتاق پرو هوشمند"
        className="fixed bottom-5 start-5 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-primary px-4 py-2.5 text-xs sm:text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90 transition-all cursor-pointer"
      >
        <Shirt className="h-4 w-4" />
        <span>اتاق پرو</span>
        {selectedProducts.length > 0 && (
          <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-bold text-accent-foreground tabular-nums">
            {toPersianDigits(selectedProducts.length)}
          </span>
        )}
      </button>

      {/* Fitting Room Drawer */}
      <Drawer
        open={isOpen}
        onClose={close}
        title="اتاق پرو هوشمند"
        side="end"
        footer={
          <div className="flex flex-col gap-2.5">
            <Button
              variant="primary"
              fullWidth
              isLoading={isGenerating}
              disabled={selectedProducts.length === 0}
              onClick={generateDemoLook}
            >
              <Sparkles className="h-4 w-4" />
              <span>{hasGeneratedLook ? "به‌روزرسانی استایل" : "پرو روی مدل"}</span>
            </Button>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setKeyInput(apiKey);
                  setKeyModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <KeyRound className="h-3.5 w-3.5" />
                <span>{apiKey ? "مدیریت کلید Gemini" : "افزودن کلید Google AI"}</span>
              </button>
              {selectedProducts.length > 0 && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                >
                  شروع مجدد
                </button>
              )}
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-5">
          <Text variant="muted" className="text-xs">
            روی آیکون چوب‌لباسی هر محصول بزنید تا به اتاق پرو اضافه شود و روی مانکن یا عکس خودتان امتحانش کنید.
          </Text>

          {/* Stage Preview */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border bg-surface-muted flex flex-col items-center justify-center p-4 text-center">
            {isGenerating ? (
              <div className="flex flex-col items-center gap-2">
                <Sparkles className="h-7 w-7 text-accent animate-pulse" />
                <p className="text-sm font-semibold">در حال آماده‌سازی استایل...</p>
                <p className="text-xs text-muted-foreground">این فرآیند چند لحظه زمان می‌برد.</p>
              </div>
            ) : uploadedPhoto ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={uploadedPhoto}
                  alt="عکس آپلود شده شما"
                  className="h-full w-full object-cover rounded-lg"
                />
                {hasGeneratedLook && selectedProducts[0] && (
                  <div className="absolute bottom-3 inset-x-3 rounded-lg bg-surface/90 backdrop-blur-md border border-border p-2.5 flex items-center gap-2.5 text-start">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={selectedProducts[0].imageSrc}
                      alt={selectedProducts[0].title}
                      className="h-10 w-10 rounded object-cover"
                    />
                    <div className="min-w-0">
                      <Badge variant="accent">پیش‌نمایش نمایشی</Badge>
                      <p className="text-xs font-semibold truncate mt-0.5">
                        {selectedProducts.map((p) => p.title).join(" + ")}
                      </p>
                    </div>
                  </div>
                )}
              </>
            ) : hasGeneratedLook && selectedProducts[0] ? (
              <div className="relative h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProducts[0].imageSrc}
                  alt={selectedProducts[0].title}
                  className="h-full w-full object-cover rounded-lg"
                />
                <Badge variant="muted" className="absolute top-3 start-3 bg-surface/90">
                  پیش‌نمایش نمایشی محصول
                </Badge>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2.5">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-accent border border-border">
                  <Shirt className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold">مانکن آماده است</p>
                <p className="text-xs text-muted-foreground max-w-xs">
                  یک یا چند لباس انتخاب کنید یا تصویر تمام‌قد خود را بارگذاری کنید.
                </p>
              </div>
            )}
          </div>

          {/* Photo Upload Controls */}
          <div className="flex items-center justify-between gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              variant="outline"
              size="sm"
              fullWidth
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{uploadedPhoto ? "تغییر عکس من" : "استفاده از عکس من"}</span>
            </Button>
            {uploadedPhoto && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setUploadedPhoto(null)}
              >
                بازگشت به مانکن
              </Button>
            )}
          </div>
          {uploadError && <AlertBanner variant="error" description={uploadError} />}

          {/* Selected Garments Tray */}
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-xs font-bold text-foreground">انتخاب‌های شما</h3>
              <span className="text-xs text-muted-foreground tabular-nums">
                {selectedProducts.length === 0
                  ? "هنوز موردی انتخاب نشده"
                  : `${toPersianDigits(selectedProducts.length)} قطعه`}
              </span>
            </div>

            {selectedProducts.length > 0 && (
              <ul className="flex flex-col gap-2">
                {selectedProducts.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="h-11 w-9 rounded object-cover bg-surface-muted shrink-0"
                      />
                      <span className="text-xs font-medium truncate">{item.title}</span>
                    </div>
                    <button
                      type="button"
                      aria-label={`حذف ${item.title}`}
                      onClick={() => removeProduct(item.id)}
                      className="p-1 text-muted-foreground hover:text-destructive transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Drawer>

      {/* Optional Gemini API Key Modal */}
      <Modal
        open={keyModalOpen}
        onClose={() => setKeyModalOpen(false)}
        title="کلید Google AI (Gemini)"
        description="کلید فقط در مرورگر شما ذخیره می‌شود و روی سرور ارسال نمی‌شود."
      >
        <div className="flex flex-col gap-4">
          <Input
            dir="ltr"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AIza..."
          />
          <div className="flex items-center justify-between gap-2">
            {apiKey ? (
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  setApiKey("");
                  setKeyInput("");
                  setKeyModalOpen(false);
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>حذف کلید</span>
              </Button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setKeyModalOpen(false)}>
                انصراف
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setApiKey(keyInput.trim());
                  setKeyModalOpen(false);
                }}
              >
                ذخیره کلید
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
