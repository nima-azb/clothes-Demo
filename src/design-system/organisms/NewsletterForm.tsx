"use client";

import * as React from "react";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { cn } from "../utils/cn";

export interface NewsletterFormProps {
  placeholder?: string;
  submitLabel?: string;
  successMessage?: string;
  className?: string;
  onSubscribe?: (email: string) => void;
}

/**
 * Self-contained newsletter subscription organism with validation and success state.
 */
export function NewsletterForm({
  placeholder = "نشانی ایمیل شما...",
  submitLabel = "عضویت",
  successMessage = "ایمیل شما با موفقیت ثبت شد.",
  className,
  onSubscribe,
}: NewsletterFormProps) {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setError("لطفاً نشانی ایمیل را وارد کنید.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("نشانی ایمیل معتبر نیست.");
      return;
    }
    setError("");
    setSubscribed(true);
    onSubscribe?.(trimmed);
  };

  if (subscribed) {
    return (
      <div className={cn("flex items-center gap-2 text-sm text-success font-medium", className)}>
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{successMessage}</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-2", className)} noValidate>
      <div className="flex items-stretch gap-2">
        <Input
          type="email"
          dir={email ? "ltr" : "rtl"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          hasError={Boolean(error)}
          className="text-start"
          aria-label={placeholder}
        />
        <Button type="submit" variant="primary" className="shrink-0">
          <span>{submitLabel}</span>
          <ArrowLeft className="h-4 w-4" />
        </Button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </form>
  );
}
