import { Star } from "lucide-react";
import { Eyebrow, Heading, RatingBadge, Text, toPersianDigits } from "@/design-system";
import type { CustomerReview } from "@/types/store";

export interface ProductReviewsSectionProps {
  rating: number;
  reviewCount: number;
  reviews: CustomerReview[];
}

export function ProductReviewsSection({
  rating,
  reviewCount,
  reviews,
}: ProductReviewsSectionProps) {
  if (reviews.length === 0) return null;

  return (
    <section className="border-t border-border/80 pt-12 sm:pt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="space-y-2">
          <Eyebrow className="text-accent">دیدگاه خریداران</Eyebrow>
          <Heading as="h2" className="text-2xl sm:text-3xl">
            تجربه مشتریان استور
          </Heading>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface px-4 py-2.5">
          <RatingBadge rating={rating} reviewCount={reviewCount} />
          <Text className="text-xs text-muted-foreground">
            بر اساس {toPersianDigits(reviewCount)} نظر ثبت‌شده
          </Text>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="flex flex-col justify-between rounded-2xl border border-border/80 bg-surface p-6 shadow-[0_2px_12px_rgba(20,20,19,0.03)] dark:shadow-none"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-1 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(review.rating)
                        ? "fill-accent text-accent"
                        : "text-border"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm leading-7 text-foreground">
                «{review.quote}»
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-border/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-foreground">{review.name}</span>
              <span className="text-muted-foreground">خریدار تاییدشده</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
