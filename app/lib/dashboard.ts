import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { Product } from "@/app/lib/types";

export type DashboardCustomer = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
};

export type DashboardOrder = {
  id: string;
  orderNumber: string;
  totalAmount: string;
  orderStatus: string;
  paymentStatus: string;
  orderedAt: string;
  trackingNumber: string | null;
};

export type DashboardWishlistItem = {
  id: string;
  createdAt: string;
  product: Product;
};

export type DashboardReview = {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  createdAt: string;
  product: {
    id: string;
    name: string;
    imageUrl: string | null;
    categoryId: string;
    category?: { id: string; name: string } | null;
  };
};

export type DashboardSummary = {
  totalOrders: number;
  wishlistCount: number;
  reviewCount: number;
  totalSpent: string;
};

export type DashboardData = {
  customer: DashboardCustomer;
  summary: DashboardSummary;
  recentOrders: DashboardOrder[];
  wishlist: DashboardWishlistItem[];
  reviews: DashboardReview[];
  recommendations: Product[];
  /** Context payload reserved for the upcoming AI Commerce Agent */
  aiContext: {
    customerId: string;
    customerName: string;
    email: string;
    recentOrderNumbers: string[];
    wishlistProductIds: string[];
    reviewCount: number;
  };
};

export async function getDashboardData(
  customerId: string
): Promise<DashboardData | null> {
  let id: bigint;
  try {
    id = BigInt(customerId);
  } catch {
    return null;
  }

  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      orders: {
        orderBy: { orderedAt: "desc" },
        include: {
          items: {
            include: {
              product: {
                select: { id: true, categoryId: true },
              },
            },
          },
        },
      },
      wishlists: {
        orderBy: { createdAt: "desc" },
        include: {
          product: {
            include: {
              category: {
                select: { id: true, name: true },
              },
            },
          },
        },
      },
      reviews: {
        orderBy: { createdAt: "desc" },
        include: {
          product: {
            include: {
              category: {
                select: { id: true, name: true },
              },
            },
          },
        },
      },
    },
  });

  if (!customer) return null;

  const totalSpent = customer.orders.reduce(
    (sum, order) => sum + Number(order.totalAmount),
    0
  );

  const ownedProductIds = new Set<string>();
  const categoryIds = new Set<bigint>();

  for (const order of customer.orders) {
    for (const item of order.items) {
      ownedProductIds.add(item.product.id.toString());
      categoryIds.add(item.product.categoryId);
    }
  }

  for (const item of customer.wishlists) {
    ownedProductIds.add(item.product.id.toString());
    categoryIds.add(item.product.categoryId);
  }

  const excludeIds = [...ownedProductIds].map((value) => BigInt(value));

  let recommendations = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(categoryIds.size > 0
        ? { categoryId: { in: [...categoryIds] } }
        : {}),
      ...(excludeIds.length > 0 ? { id: { notIn: excludeIds } } : {}),
    },
    include: {
      category: { select: { id: true, name: true } },
    },
    orderBy: { rating: "desc" },
    take: 4,
  });

  if (recommendations.length < 4) {
    const fallback = await prisma.product.findMany({
      where: {
        isActive: true,
        ...(excludeIds.length > 0
          ? {
              id: {
                notIn: [
                  ...excludeIds,
                  ...recommendations.map((product) => product.id),
                ],
              },
            }
          : recommendations.length > 0
            ? { id: { notIn: recommendations.map((product) => product.id) } }
            : {}),
      },
      include: {
        category: { select: { id: true, name: true } },
      },
      orderBy: { rating: "desc" },
      take: 4 - recommendations.length,
    });
    recommendations = [...recommendations, ...fallback];
  }

  const serializedCustomer = serialize<DashboardCustomer>({
    id: customer.id,
    firstName: customer.firstName,
    lastName: customer.lastName,
    email: customer.email,
    phone: customer.phone,
    city: customer.city,
    state: customer.state,
    country: customer.country,
  });

  const recentOrders = serialize<DashboardOrder[]>(
    customer.orders.slice(0, 6).map((order) => ({
      id: order.id,
      orderNumber: order.orderNumber,
      totalAmount: order.totalAmount,
      orderStatus: order.orderStatus,
      paymentStatus: order.paymentStatus,
      orderedAt: order.orderedAt,
      trackingNumber: order.trackingNumber,
    }))
  );

  const wishlist = serialize<DashboardWishlistItem[]>(
    customer.wishlists.slice(0, 8).map((item) => ({
      id: item.id,
      createdAt: item.createdAt,
      product: item.product,
    }))
  );

  const reviews = serialize<DashboardReview[]>(
    customer.reviews.slice(0, 6).map((review) => ({
      id: review.id,
      rating: review.rating,
      title: review.title,
      comment: review.comment,
      createdAt: review.createdAt,
      product: review.product,
    }))
  );

  const recommendationProducts = serialize<Product[]>(recommendations);

  return {
    customer: serializedCustomer,
    summary: {
      totalOrders: customer.orders.length,
      wishlistCount: customer.wishlists.length,
      reviewCount: customer.reviews.length,
      totalSpent: totalSpent.toFixed(2),
    },
    recentOrders,
    wishlist,
    reviews,
    recommendations: recommendationProducts,
    aiContext: {
      customerId: serializedCustomer.id,
      customerName: `${serializedCustomer.firstName} ${serializedCustomer.lastName}`,
      email: serializedCustomer.email,
      recentOrderNumbers: recentOrders.map((order) => order.orderNumber),
      wishlistProductIds: wishlist.map((item) => item.product.id),
      reviewCount: customer.reviews.length,
    },
  };
}
