import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { ReviewResult } from "@/app/lib/agent/types";
import { parseDatabaseId } from "@/app/lib/agent/tools/shared";

export async function getCustomerReviews(
  customerId: string,
  limit = 20
): Promise<ReviewResult[]> {
  const id = parseDatabaseId(customerId);
  if (!id) return [];

  const reviews = await prisma.review.findMany({
    where: { customerId: id },
    select: {
      id: true,
      rating: true,
      title: true,
      comment: true,
      createdAt: true,
      product: {
        select: {
          id: true,
          sku: true,
          name: true,
          brand: true,
          imageUrl: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
    take: Math.min(Math.max(limit, 1), 50),
  });

  return serialize<ReviewResult[]>(reviews);
}
