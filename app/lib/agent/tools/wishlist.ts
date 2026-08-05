import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { WishlistResult } from "@/app/lib/agent/types";
import {
  parseDatabaseId,
  productResultSelect,
} from "@/app/lib/agent/tools/shared";

export async function getWishlist(
  customerId: string,
  limit = 20
): Promise<WishlistResult[]> {
  const id = parseDatabaseId(customerId);
  if (!id) return [];

  const items = await prisma.wishlist.findMany({
    where: { customerId: id },
    select: {
      id: true,
      createdAt: true,
      product: {
        select: productResultSelect,
      },
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(Math.max(limit, 1), 50),
  });

  return serialize<WishlistResult[]>(items);
}
