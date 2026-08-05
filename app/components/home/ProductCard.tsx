"use client";

import { useState } from "react";
import { formatPrice } from "@/app/lib/format";
import type { Product } from "@/app/lib/types";
import ProductMedia from "./ProductMedia";

type ProductCardProps = {
  product: Product;
  badge?: string;
};

export default function ProductCard({ product, badge }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_14px_36px_-28px_rgba(11,18,32,0.45)] transition duration-300 ease-out hover:-translate-y-1.5 hover:border-accent/25 hover:shadow-[0_28px_56px_-28px_rgba(15,118,110,0.4)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <ProductMedia product={product} />

        <button
          type="button"
          onClick={() => setWishlisted((value) => !value)}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className={`absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition duration-300 hover:scale-110 active:scale-95 ${
            wishlisted
              ? "border-rose-200 bg-rose-50 text-rose-600 shadow-[0_8px_20px_-10px_rgba(225,29,72,0.7)]"
              : "border-white/70 bg-white/85 text-muted hover:border-rose-200 hover:bg-rose-50 hover:text-rose-500"
          }`}
        >
          <HeartIcon filled={wishlisted} />
        </button>

        <div className="absolute left-3 top-3 flex max-w-[70%] flex-col gap-1.5">
          {badge ? (
            <span className="w-fit rounded-full bg-ink/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur">
              {badge}
            </span>
          ) : null}
          {product.brand ? (
            <span className="w-fit rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink backdrop-blur">
              {product.brand}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold leading-snug tracking-tight text-ink sm:text-base">
            {product.name}
          </h3>
          <p className="shrink-0 font-display text-base font-semibold tracking-tight text-accent-deep">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-2.5 flex items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700 ring-1 ring-amber-100">
            <StarIcon />
            <span className="font-semibold">{product.rating.toFixed(1)}</span>
          </span>
          <span className="text-muted">
            {product.inventory > 0 ? "In stock" : "Out of stock"}
          </span>
        </div>

        {product.description ? (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">
            {product.description}
          </p>
        ) : null}

        <div className="mt-auto pt-5">
          <a
            href={`#product-${product.id}`}
            className="group/btn relative inline-flex h-11 w-full items-center justify-center overflow-hidden rounded-full bg-ink text-sm font-semibold text-white transition duration-300 hover:bg-accent-deep hover:shadow-[0_14px_30px_-16px_rgba(15,118,110,0.75)] active:scale-[0.98]"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Details
              <span className="transition duration-300 group-hover/btn:translate-x-0.5">
                →
              </span>
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 transition duration-300"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 7.5a3.8 3.8 0 0 1 7 3.3C19 15.6 12 20 12 20Z"
      />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5"
      fill="currentColor"
      aria-hidden
    >
      <path d="m12 3.5 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.9 7.2 18.4l.9-5.4L4.2 9.2l5.4-.8L12 3.5Z" />
    </svg>
  );
}
