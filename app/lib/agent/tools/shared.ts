import { serialize } from "@/app/lib/format";
import type { ProductResult } from "@/app/lib/agent/types";

export const productResultSelect = {
  id: true,
  sku: true,
  name: true,
  description: true,
  brand: true,
  price: true,
  inventory: true,
  imageUrl: true,
  rating: true,
  category: {
    select: {
      id: true,
      name: true,
    },
  },
} as const;

export function parseDatabaseId(value: string): bigint | null {
  if (!/^\d+$/.test(value)) {
    return null;
  }

  try {
    return BigInt(value);
  } catch {
    return null;
  }
}

export function serializeProductResults(data: unknown): ProductResult[] {
  return serialize<ProductResult[]>(data);
}
