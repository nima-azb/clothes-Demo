const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

/** Convert Latin digits in a string or number to Persian digits. */
export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/** Format a numeric amount as Persian Toman (e.g. "۲,۴۵۰,۰۰۰ تومان"). */
export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat("fa-IR").format(Math.round(amount));
  return `${formatted} تومان`;
}

/** Calculate rounded discount percentage between compareAtPrice and price. */
export function calcDiscountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}
