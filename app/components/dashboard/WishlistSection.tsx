import { formatPrice } from "@/app/lib/format";
import type { DashboardWishlistItem } from "@/app/lib/dashboard";
import ProductMedia from "@/app/components/home/ProductMedia";

type WishlistSectionProps = {
  items: DashboardWishlistItem[];
};

export default function WishlistSection({ items }: WishlistSectionProps) {
  return (
    <section className="rounded-[1.75rem] border border-border bg-surface p-5 shadow-[0_16px_40px_-28px_rgba(11,18,32,0.3)] sm:p-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
          Saved
        </p>
        <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
          Wishlist
        </h2>
      </div>

      {items.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-background px-4 py-10 text-center text-sm text-muted">
          No wishlist items yet.
        </div>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.id}
              className="group flex gap-3 overflow-hidden rounded-2xl border border-border bg-background/60 p-3 transition hover:border-accent/30"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                <ProductMedia product={item.product} />
              </div>
              <div className="min-w-0 flex-1 py-0.5">
                <p className="truncate font-display text-sm font-semibold text-ink">
                  {item.product.name}
                </p>
                <p className="mt-1 text-sm font-semibold text-accent-deep">
                  {formatPrice(item.product.price)}
                </p>
                <p className="mt-1 truncate text-xs text-muted">
                  {item.product.brand ?? item.product.category?.name ?? "Product"}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
