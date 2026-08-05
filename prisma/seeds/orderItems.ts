import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});
export async function seedOrderItems() {
  console.log("📦 Seeding Order Items...");

  const orders = await prisma.order.findMany();

  const products = await prisma.product.findMany();

  if (orders.length === 0) {
    throw new Error(
      "No orders found. Please seed orders before order items."
    );
  }

  if (products.length === 0) {
    throw new Error(
      "No products found. Please seed products before order items."
    );
  }

  let totalItemsCreated = 0;

  for (const order of orders) {
    const itemCount = faker.number.int({
      min: 1,
      max: 5,
    });

    const selectedProducts = faker.helpers.arrayElements(
      products,
      itemCount
    );

    let orderTotal = 0;

    for (const product of selectedProducts) {
      const quantity = faker.number.int({
        min: 1,
        max: 4,
      });

      const price = parseFloat(product.price.toString());

      orderTotal += price * quantity;

      await prisma.orderItem.create({
        data: {
          orderId: order.id,
          productId: product.id,
          quantity,
          price,
        },
      });

      totalItemsCreated++;
    }

    await prisma.order.update({
      where: {
        id: order.id,
      },
      data: {
        totalAmount: orderTotal,
      },
    });
  }

  console.log(
    `✅ Successfully seeded ${totalItemsCreated} order items.`
  );
}