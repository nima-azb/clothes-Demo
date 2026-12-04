import { Quote, User } from "lucide-react";
import { Heading, RatingBadge } from "@/design-system";
import { CUSTOMER_REVIEWS } from "@/data/catalog";

/**
 * 12. Customer Reviews ("تجربه مشتریان")
 */
export function ReviewsSection() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
          <div className="flex items-center justify-center gap-4">
            <span
              className="hidden sm:block h-px w-10 bg-border"
              aria-hidden="true"
            />
            <Heading
              as="h2"
              size="xl"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight"
            >
              تجربه مشتریان
            </Heading>
            <span
              className="hidden sm:block h-px w-10 bg-border"
              aria-hidden="true"
            />
          </div>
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
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted text-foreground"
                >
                  <User className="h-4 w-4" />
                </div>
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
