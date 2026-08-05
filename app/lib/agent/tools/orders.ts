import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { OrderResult } from "@/app/lib/agent/types";
import {
  parseDatabaseId,
  productResultSelect,
} from "@/app/lib/agent/tools/shared";

const orderSelect = {
  id: true,
  orderNumber: true,
  totalAmount: true,
  orderStatus: true,
  paymentStatus: true,
  trackingNumber: true,
  shippingAddress: true,
  orderedAt: true,
  items: {
    select: {
      id: true,
      quantity: true,
      price: true,
      product: {
        select: productResultSelect,
      },
    },
  },
} as const;

export async function getLatestOrder(
  customerId: string
): Promise<OrderResult | null> {
  const id = parseDatabaseId(customerId);
  if (!id) return null;

  const order = await prisma.order.findFirst({
    where: { customerId: id },
    select: orderSelect,
    orderBy: { orderedAt: "desc" },
  });

  return order ? serialize<OrderResult>(order) : null;
}

export async function getOrderHistory(
  customerId: string,
  limit = 10
): Promise<OrderResult[]> {
  const id = parseDatabaseId(customerId);
  if (!id) return [];

  const orders = await prisma.order.findMany({
    where: { customerId: id },
    select: orderSelect,
    orderBy: { orderedAt: "desc" },
    take: Math.min(Math.max(limit, 1), 25),
  });

  return serialize<OrderResult[]>(orders);
}
