import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});
export async function seedWishlists() {
  console.log("❤️ Seeding Wishlists...");

  const customers = await prisma.customer.findMany();
  const products = await prisma.product.findMany();

  if (customers.length === 0) {
    throw new Error(
      "No customers found. Please seed customers before wishlists."
    );
  }

  if (products.length === 0) {
    throw new Error(
      "No products found. Please seed products before wishlists."
    );
  }

  const usedPairs = new Set<string>();

  let wishlistCount = 0;

  while (wishlistCount < 150) {
    const customer = faker.helpers.arrayElement(customers);
    const product = faker.helpers.arrayElement(products);

    const key = `${customer.id}-${product.id}`;

    if (usedPairs.has(key)) {
      continue;
    }

    usedPairs.add(key);

    await prisma.wishlist.create({
      data: {
        customerId: customer.id,
        productId: product.id,
      },
    });

    wishlistCount++;
  }

  console.log(`✅ Successfully seeded ${wishlistCount} wishlist items.`);
}