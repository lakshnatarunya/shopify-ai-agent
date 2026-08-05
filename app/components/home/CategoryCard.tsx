"use client";

import type { Category } from "@/app/lib/types";
import type { ReactNode } from "react";

const categoryStyles: Record<
  string,
  { gradient: string; accent: string; icon: ReactNode }
> = {
  Electronics: {
    gradient: "from-[#0f766e] to-[#0e7490]",
    accent: "bg-teal-50 text-teal-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 3h6l1 4H8L9 3Zm-2 4h10v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7Zm4 4v5m4-5v5"
      />
    ),
  },
  Fashion: {
    gradient: "from-[#1e3a5f] to-[#334155]",
    accent: "bg-slate-100 text-slate-700",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 5h8l2 4-3 1v9H9V10L6 9l2-4Zm4 0v4"
      />
    ),
  },
  "Home & Kitchen": {
    gradient: "from-[#3f6212] to-[#4d7c0f]",
    accent: "bg-lime-50 text-lime-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z"
      />
    ),
  },
  Beauty: {
    gradient: "from-[#9d174d] to-[#be185d]",
    accent: "bg-rose-50 text-rose-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3.5c2 2.2 3.2 4.2 3.2 6.2a3.2 3.2 0 1 1-6.4 0c0-2 1.2-4 3.2-6.2ZM8 18h8M9.5 21h5"
      />
    ),
  },
  Books: {
    gradient: "from-[#1e40af] to-[#1d4ed8]",
    accent: "bg-blue-50 text-blue-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 5.5A2.5 2.5 0 0 1 8.5 3H19v15.5H8.5A2.5 2.5 0 0 0 6 21V5.5Zm0 0V21"
      />
    ),
  },
  Sports: {
    gradient: "from-[#b45309] to-[#d97706]",
    accent: "bg-amber-50 text-amber-800",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path strokeLinecap="round" d="M12 4v16M4.5 9.5h15M4.5 14.5h15" />
      </>
    ),
  },
  Toys: {
    gradient: "from-[#0f766e] to-[#059669]",
    accent: "bg-emerald-50 text-emerald-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 10V8a4 4 0 1 1 8 0v2m-9 0h10l1 9H8l1-9Zm3 4h4"
      />
    ),
  },
  Groceries: {
    gradient: "from-[#365314] to-[#4d7c0f]",
    accent: "bg-green-50 text-green-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 8h12l-1 12H7L6 8Zm3-3h6l1 3H8l1-3Z"
      />
    ),
  },
  Furniture: {
    gradient: "from-[#44403c] to-[#57534e]",
    accent: "bg-stone-100 text-stone-700",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 12h14v5H5v-5Zm2-5h10v5H7V7Zm1 10v3m8-3v3"
      />
    ),
  },
  Accessories: {
    gradient: "from-[#0e7490] to-[#155e75]",
    accent: "bg-cyan-50 text-cyan-800",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7 8h10l1 4H6l1-4Zm-1 4 1 8h10l1-8M9 8V6.5A3 3 0 0 1 12 3.5 3 3 0 0 1 15 6.5V8"
      />
    ),
  },
};

const fallbackStyle = {
  gradient: "from-[#0f766e] to-[#115e59]",
  accent: "bg-teal-50 text-teal-800",
  icon: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 3.5 13.8 9H20l-5 3.6L16.8 18 12 14.8 7.2 18 9 12.6 4 9h6.2L12 3.5Z"
    />
  ),
};

type CategoryCardProps = {
  category: Category;
  selected?: boolean;
  onSelect: (categoryId: string) => void;
};

export default function CategoryCard({
  category,
  selected = false,
  onSelect,
}: CategoryCardProps) {
  const style = categoryStyles[category.name] ?? fallbackStyle;

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      aria-pressed={selected}
      className={`group relative block w-full overflow-hidden rounded-3xl border bg-surface text-left transition duration-300 hover:-translate-y-1 ${
        selected
          ? "border-accent/50 shadow-[0_24px_50px_-28px_rgba(15,118,110,0.55)] ring-2 ring-accent/30"
          : "border-border shadow-[0_18px_40px_-28px_rgba(11,18,32,0.35)] hover:shadow-[0_24px_50px_-28px_rgba(15,118,110,0.4)]"
      }`}
    >
      <div className={`h-28 bg-gradient-to-br ${style.gradient}`}>
        <div className="flex h-full items-end justify-between p-5">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur transition duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden
            >
              {style.icon}
            </svg>
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white backdrop-blur">
            {selected ? "Selected" : "Explore"}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3
          className={`font-display text-lg font-semibold transition ${
            selected ? "text-accent-deep" : "text-ink group-hover:text-accent-deep"
          }`}
        >
          {category.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {category.description ?? "Curated picks in this category."}
        </p>
        <span
          className={`mt-4 inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${style.accent}`}
        >
          {selected ? "Filtering products" : "Shop collection"}
        </span>
      </div>
    </button>
  );
}
