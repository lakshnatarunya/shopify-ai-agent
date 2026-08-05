"use client";

import { useState, useTransition } from "react";
import type { Category, Product } from "@/app/lib/types";
import CategoryCard from "./CategoryCard";
import ProductCard from "./ProductCard";

type CatalogSectionProps = {
  categories: Category[];
  products: Product[];
};

export default function CatalogSection({
  categories,
  products,
}: CatalogSectionProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const selectedCategory =
    categories.find((category) => category.id === selectedCategoryId) ?? null;

  const visibleProducts = selectedCategoryId
    ? products.filter((product) => product.categoryId === selectedCategoryId)
    : products.slice(0, 8);

  function handleCategorySelect(categoryId: string) {
    startTransition(() => {
      setSelectedCategoryId((current) =>
        current === categoryId ? null : categoryId
      );
    });

    window.requestAnimationFrame(() => {
      document
        .getElementById("featured-products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function clearFilter() {
    startTransition(() => setSelectedCategoryId(null));
  }

  return (
    <>
      <section id="categories" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">
                Categories
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Browse by intent
              </h2>
              <p className="mt-3 text-base text-muted">
                Start with a category, or let AI recommend across the entire
                catalog.
              </p>
            </div>
            <a
              href="#ai-assistant"
              className="text-sm font-semibold text-accent-deep transition hover:text-ink"
            >
              Ask AI to choose →
            </a>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                selected={selectedCategoryId === category.id}
                onSelect={handleCategorySelect}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="featured-products" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">
                Featured
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Products worth exploring
              </h2>
              <p className="mt-3 text-base text-muted">
                Premium cards powered by your live catalog — ready for AI-guided
                discovery.
              </p>
            </div>

            {selectedCategory ? (
              <div className="flex flex-wrap items-center gap-3 animate-fade-up">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent-deep">
                  Showing {selectedCategory.name} Products
                </span>
                <button
                  type="button"
                  onClick={clearFilter}
                  className="text-sm font-semibold text-muted transition hover:text-ink"
                >
                  Clear filter
                </button>
              </div>
            ) : (
              <span className="inline-flex items-center rounded-full border border-border bg-white px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Personalized picks
              </span>
            )}
          </div>

          <div
            className={`mt-10 transition-opacity duration-300 ${
              isPending ? "opacity-55" : "opacity-100"
            }`}
          >
            {visibleProducts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-16 text-center">
                <p className="font-display text-lg font-semibold text-ink">
                  No products in this category yet
                </p>
                <p className="mt-2 text-sm text-muted">
                  Try another category or clear the filter to browse featured
                  picks.
                </p>
                <button
                  type="button"
                  onClick={clearFilter}
                  className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition hover:bg-accent-deep"
                >
                  Show all featured
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {visibleProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    badge={
                      index === 0
                        ? "AI Recommended"
                        : index === 1
                          ? "Personalized"
                          : undefined
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
