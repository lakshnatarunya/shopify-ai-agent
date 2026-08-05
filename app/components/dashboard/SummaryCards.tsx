import { formatPrice } from "@/app/lib/format";
import type { DashboardSummary } from "@/app/lib/dashboard";

type SummaryCardsProps = {
  summary: DashboardSummary;
};

const cards = [
  {
    key: "orders" as const,
    label: "Total Orders",
    hint: "Lifetime history",
  },
  {
    key: "wishlist" as const,
    label: "Wishlist Items",
    hint: "Saved for later",
  },
  {
    key: "reviews" as const,
    label: "Reviews Written",
    hint: "Your feedback",
  },
  {
    key: "spent" as const,
    label: "Total Amount Spent",
    hint: "Lifetime value",
  },
];

export default function SummaryCards({ summary }: SummaryCardsProps) {
  const values = {
    orders: String(summary.totalOrders),
    wishlist: String(summary.wishlistCount),
    reviews: String(summary.reviewCount),
    spent: formatPrice(summary.totalSpent),
  };

  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
            Overview
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
            Shopping summary
          </h2>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <article
            key={card.key}
            className="rounded-3xl border border-border bg-surface p-5 shadow-[0_16px_40px_-28px_rgba(11,18,32,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-28px_rgba(15,118,110,0.35)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
              {card.label}
            </p>
            <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
              {values[card.key]}
            </p>
            <p className="mt-2 text-sm text-muted">{card.hint}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
