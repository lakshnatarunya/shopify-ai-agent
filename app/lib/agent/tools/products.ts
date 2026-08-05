import prisma from "@/app/lib/prisma";
import type { ProductResult } from "@/app/lib/agent/types";
import {
  parseDatabaseId,
  productResultSelect,
  serializeProductResults,
} from "@/app/lib/agent/tools/shared";

const SEARCH_STOP_WORDS = new Set([
  "a",
  "an",
  "and",
  "for",
  "find",
  "me",
  "of",
  "please",
  "product",
  "products",
  "search",
  "show",
  "the",
  "under",
  "with",
]);

const SEARCH_SYNONYMS: Record<string, string[]> = {
  headphone: ["headphone", "headphones", "earbud", "earbuds", "audio"],
  headphones: ["headphone", "headphones", "earbud", "earbuds", "audio"],
  earbuds: ["earbud", "earbuds", "headphone", "headphones", "audio"],
  cellphone: ["cellphone", "phone", "smartphone"],
  mobile: ["mobile", "phone", "smartphone"],
  sneaker: ["sneaker", "sneakers", "shoe", "shoes"],
  sneakers: ["sneaker", "sneakers", "shoe", "shoes"],
};

export type ProductSearchOptions = {
  query?: string;
  maxPrice?: number;
  categoryId?: string;
  limit?: number;
};

function getSearchTerms(query: string): string[] {
  const baseTerms = query
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .map((term) => term.trim())
    .filter((term) => term.length > 1 && !SEARCH_STOP_WORDS.has(term));

  return [
    ...new Set(
      baseTerms.flatMap((term) => SEARCH_SYNONYMS[term] ?? [term])
    ),
  ].slice(0, 12);
}

export async function searchProducts(
  options: ProductSearchOptions = {}
): Promise<ProductResult[]> {
  const query = options.query?.trim() ?? "";
  const terms = getSearchTerms(query);
  const categoryId = options.categoryId
    ? parseDatabaseId(options.categoryId)
    : null;
  const take = Math.min(Math.max(options.limit ?? 8, 1), 20);

  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(options.maxPrice !== undefined
        ? { price: { lte: options.maxPrice } }
        : {}),
      ...(categoryId ? { categoryId } : {}),
      ...(terms.length > 0
        ? {
            OR: terms.flatMap((term) => [
              { name: { contains: term, mode: "insensitive" as const } },
              { description: { contains: term, mode: "insensitive" as const } },
              { brand: { contains: term, mode: "insensitive" as const } },
              {
                category: {
                  name: { contains: term, mode: "insensitive" as const },
                },
              },
            ]),
          }
        : {}),
    },
    select: productResultSelect,
    orderBy: [{ rating: "desc" }, { inventory: "desc" }],
    take,
  });

  return serializeProductResults(products);
}

export async function getProduct(
  reference: string
): Promise<ProductResult | null> {
  const trimmed = reference.trim();
  if (!trimmed) return null;

  const id = parseDatabaseId(trimmed);
  const product = await prisma.product.findFirst({
    where: {
      isActive: true,
      OR: [
        ...(id ? [{ id }] : []),
        { sku: { equals: trimmed, mode: "insensitive" } },
        { name: { equals: trimmed, mode: "insensitive" } },
        { name: { contains: trimmed, mode: "insensitive" } },
      ],
    },
    select: productResultSelect,
    orderBy: { rating: "desc" },
  });

  if (!product) return null;
  return serializeProductResults([product])[0] ?? null;
}

export async function compareProducts(
  references: string[]
): Promise<ProductResult[]> {
  const normalized = [
    ...new Set(references.map((value) => value.trim()).filter(Boolean)),
  ].slice(0, 4);

  const matches = await Promise.all(
    normalized.map(async (reference) => {
      const exact = await getProduct(reference);
      if (exact) return exact;
      const [searchMatch] = await searchProducts({ query: reference, limit: 1 });
      return searchMatch ?? null;
    })
  );

  return matches.filter(
    (product, index): product is ProductResult =>
      product !== null &&
      matches.findIndex((candidate) => candidate?.id === product.id) === index
  );
}
