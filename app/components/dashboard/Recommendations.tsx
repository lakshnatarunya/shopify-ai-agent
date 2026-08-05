import ProductCard from "@/app/components/home/ProductCard";
import type { Product } from "@/app/lib/types";

type RecommendationsProps = {
  products: Product[];
};

export default function Recommendations({ products }: RecommendationsProps) {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
            For you
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-ink">
            Recommended products
          </h2>
          <p className="mt-2 text-sm text-muted">
            Based on your purchases and wishlist categories.
          </p>
        </div>
        <span className="rounded-full border border-accent/20 bg-accent-soft px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-deep">
          AI Recommended
        </span>
      </div>

      {products.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-border bg-surface px-4 py-12 text-center text-sm text-muted">
          No recommendations available yet.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              badge={index === 0 ? "Personalized" : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
