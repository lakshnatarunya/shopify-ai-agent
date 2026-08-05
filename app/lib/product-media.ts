const PLACEHOLDER_HOSTS = [
  "picsum.photos",
  "fastly.picsum.photos",
  "loremflickr.com",
  "placehold.co",
  "via.placeholder.com",
];

export type CategoryVisual = {
  label: string;
  from: string;
  to: string;
  accent: string;
  motif: "device" | "fashion" | "home" | "beauty" | "book" | "sport" | "toy" | "grocery" | "furniture" | "accessory" | "default";
};

const CATEGORY_VISUALS: Record<string, CategoryVisual> = {
  Electronics: {
    label: "Electronics",
    from: "#0f766e",
    to: "#0e7490",
    accent: "#5eead4",
    motif: "device",
  },
  Fashion: {
    label: "Fashion",
    from: "#1e3a5f",
    to: "#475569",
    accent: "#cbd5e1",
    motif: "fashion",
  },
  "Home & Kitchen": {
    label: "Home & Kitchen",
    from: "#3f6212",
    to: "#65a30d",
    accent: "#d9f99d",
    motif: "home",
  },
  Beauty: {
    label: "Beauty",
    from: "#9d174d",
    to: "#db2777",
    accent: "#fbcfe8",
    motif: "beauty",
  },
  Books: {
    label: "Books",
    from: "#1e40af",
    to: "#2563eb",
    accent: "#bfdbfe",
    motif: "book",
  },
  Sports: {
    label: "Sports",
    from: "#b45309",
    to: "#ea580c",
    accent: "#fed7aa",
    motif: "sport",
  },
  Toys: {
    label: "Toys",
    from: "#0f766e",
    to: "#059669",
    accent: "#a7f3d0",
    motif: "toy",
  },
  Groceries: {
    label: "Groceries",
    from: "#365314",
    to: "#4d7c0f",
    accent: "#bbf7d0",
    motif: "grocery",
  },
  Furniture: {
    label: "Furniture",
    from: "#44403c",
    to: "#78716c",
    accent: "#e7e5e4",
    motif: "furniture",
  },
  Accessories: {
    label: "Accessories",
    from: "#0e7490",
    to: "#155e75",
    accent: "#a5f3fc",
    motif: "accessory",
  },
};

const FALLBACK_VISUAL: CategoryVisual = {
  label: "Product",
  from: "#0f766e",
  to: "#115e59",
  accent: "#99f6e4",
  motif: "default",
};

export function isPlaceholderImageUrl(url: string | null | undefined): boolean {
  if (!url) return true;

  try {
    const host = new URL(url).hostname.replace(/^www\./, "");
    return PLACEHOLDER_HOSTS.some(
      (placeholder) => host === placeholder || host.endsWith(`.${placeholder}`)
    );
  } catch {
    return true;
  }
}

export function getCategoryVisual(categoryName?: string | null): CategoryVisual {
  if (!categoryName) return FALLBACK_VISUAL;
  return CATEGORY_VISUALS[categoryName] ?? FALLBACK_VISUAL;
}

/**
 * Resolves product imagery for the UI.
 * Real catalog images win; known placeholder hosts fall back to category visuals.
 * Swap this helper when real Shopify/CDN assets are ready.
 */
export function resolveProductImage(product: {
  imageUrl: string | null;
  category?: { name: string } | null;
}): { kind: "image"; src: string } | { kind: "illustration"; visual: CategoryVisual } {
  if (product.imageUrl && !isPlaceholderImageUrl(product.imageUrl)) {
    return { kind: "image", src: product.imageUrl };
  }

  return {
    kind: "illustration",
    visual: getCategoryVisual(product.category?.name),
  };
}
