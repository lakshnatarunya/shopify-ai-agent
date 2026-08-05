import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

const reviewTitles = [
  "Excellent Product",
  "Worth the Money",
  "Highly Recommended",
  "Amazing Quality",
  "Very Satisfied",
  "Good Value",
  "Loved It",
  "Could Be Better",
  "Five Stars",
  "Great Purchase",
];

export async function seedReviews() {
  console.log("⭐ Seeding Reviews...");

  const customers = await prisma.customer.findMany();
  const products = await prisma.product.findMany();

  if (customers.length === 0) {
    throw new Error(
      "No customers found. Please seed customers before reviews."
    );
  }

  if (products.length === 0) {
    throw new Error(
      "No products found. Please seed products before reviews."
    );
  }

  const usedPairs = new Set<string>();

  let reviewCount = 0;

  while (reviewCount < 200) {
    const customer = faker.helpers.arrayElement(customers);
    const product = faker.helpers.arrayElement(products);

    const key = `${customer.id}-${product.id}`;

    if (usedPairs.has(key)) {
      continue;
    }

    usedPairs.add(key);

    await prisma.review.create({
      data: {
        customerId: customer.id,
        productId: product.id,

        rating: faker.number.int({
          min: 1,
          max: 5,
        }),

        title: faker.helpers.arrayElement(reviewTitles),

        comment: faker.lorem.sentences({
          min: 2,
          max: 4,
        }),
      },
    });

    reviewCount++;
  }

  console.log(`✅ Successfully seeded ${reviewCount} reviews.`);
}