import prisma from "@/app/lib/prisma";
import type { RecommendationResult } from "@/app/lib/agent/types";
import {
  parseDatabaseId,
  productResultSelect,
  serializeProductResults,
} from "@/app/lib/agent/tools/shared";

export async function recommendProducts(
  customerId: string,
  limit = 8
): Promise<RecommendationResult> {
  const id = parseDatabaseId(customerId);
  if (!id) {
    return {
      products: [],
      basedOn: {
        categoryIds: [],
        categories: [],
        purchaseCount: 0,
        wishlistCount: 0,
      },
    };
  }

  const [purchases, wishlist] = await Promise.all([
    prisma.orderItem.findMany({
      where: { order: { customerId: id } },
      select: {
        productId: true,
        quantity: true,
        product: {
          select: {
            categoryId: true,
            category: { select: { name: true } },
          },
        },
      },
    }),
    prisma.wishlist.findMany({
      where: { customerId: id },
      select: {
        productId: true,
        product: {
          select: {
            categoryId: true,
            category: { select: { name: true } },
          },
        },
      },
    }),
  ]);

  const excludedProductIds = new Set<bigint>();
  const categoryScores = new Map<
    bigint,
    { name: string; score: number }
  >();

  for (const purchase of purchases) {
    excludedProductIds.add(purchase.productId);
    const current = categoryScores.get(purchase.product.categoryId);
    categoryScores.set(purchase.product.categoryId, {
      name: purchase.product.category.name,
      score: (current?.score ?? 0) + Math.max(purchase.quantity, 1),
    });
  }

  for (const item of wishlist) {
    excludedProductIds.add(item.productId);
    const current = categoryScores.get(item.product.categoryId);
    categoryScores.set(item.product.categoryId, {
      name: item.product.category.name,
      score: (current?.score ?? 0) + 2,
    });
  }

  const rankedCategories = [...categoryScores.entries()].sort(
    (left, right) => right[1].score - left[1].score
  );
  const preferredCategoryIds = rankedCategories.map(([categoryId]) => categoryId);
  const take = Math.min(Math.max(limit, 1), 20);

  let products = await prisma.product.findMany({
    where: {
      isActive: true,
      inventory: { gt: 0 },
      ...(preferredCategoryIds.length > 0
        ? { categoryId: { in: preferredCategoryIds } }
        : {}),
      ...(excludedProductIds.size > 0
        ? { id: { notIn: [...excludedProductIds] } }
        : {}),
    },
    select: productResultSelect,
    orderBy: [{ rating: "desc" }, { inventory: "desc" }],
    take,
  });

  if (products.length < take) {
    const alreadySelected = products.map((product) => product.id);
    const fallback = await prisma.product.findMany({
      where: {
        isActive: true,
        inventory: { gt: 0 },
        id: {
          notIn: [...excludedProductIds, ...alreadySelected],
        },
      },
      select: productResultSelect,
      orderBy: [{ rating: "desc" }, { inventory: "desc" }],
      take: take - products.length,
    });
    products = [...products, ...fallback];
  }

  return {
    products: serializeProductResults(products),
    basedOn: {
      categoryIds: preferredCategoryIds.map(String),
      categories: rankedCategories.map(([, details]) => details.name),
      purchaseCount: purchases.reduce(
        (total, purchase) => total + purchase.quantity,
        0
      ),
      wishlistCount: wishlist.length,
    },
  };
}
