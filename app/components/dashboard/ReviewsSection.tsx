import { formatDate } from "@/app/lib/format";
import type { DashboardReview } from "@/app/lib/dashboard";

type ReviewsSectionProps = {
  reviews: DashboardReview[];
};

export default function ReviewsSection({ reviews }: ReviewsSectionProps) {
  return (
    <section className="rounded-[1.75rem] border border-border bg-surface p-5 shadow-[0_16px_40px_-28px_rgba(11,18,32,0.3)] sm:p-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
          Feedback
        </p>
        <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Your reviews
        </h2>
      </div>

      {reviews.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-background px-4 py-10 text-center text-sm text-muted">
          No reviews written yet.
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-border bg-background/70 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-display text-sm font-semibold text-ink">
                    {review.product.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {formatDate(review.createdAt)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-100">
                  ★ {review.rating}
                </span>
              </div>
              {review.title ? (
                <p className="mt-3 text-sm font-semibold text-ink">
                  {review.title}
                </p>
              ) : null}
              {review.comment ? (
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {review.comment}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
