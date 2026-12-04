import { Quote } from "lucide-react";
import { Avatar, Heading, RatingBadge } from "@/design-system";
import { CUSTOMER_REVIEWS } from "@/data/catalog";

/**
 * 12. Customer Reviews ("تجربه مشتریان")
 */
export function ReviewsSection() {
  return (
    <section className="border-t border-border bg-surface-muted/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Heading as="h2" size="xl">
            تجربه <span className="text-accent">مشتریان</span>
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
