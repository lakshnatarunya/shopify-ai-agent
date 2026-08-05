import { PrismaPg } from "@prisma/adapter-pg";
import {
  PrismaClient,
  OrderStatus,
  PaymentStatus,
} from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

  export async function seedOrders() {
    console.log("🛒 Seeding Orders...");
  
    const customers = await prisma.customer.findMany();
  
    if (customers.length === 0) {
      throw new Error(
        "No customers found. Please seed customers before orders."
      );
    }
  
    const createdOrders = [];
  
    for (let i = 0; i < 120; i++) {
      const customer = faker.helpers.arrayElement(customers);
  
      const order = await prisma.order.create({
        data: {
          orderNumber: `ORD-${faker.string.alphanumeric({
            length: 10,
            casing: "upper",
          })}`,
  
          customerId: customer.id,
  
          // Updated later in orderItems.ts
          totalAmount: 0,
  
          orderStatus: faker.helpers.arrayElement([
            OrderStatus.PENDING,
            OrderStatus.PROCESSING,
            OrderStatus.SHIPPED,
            OrderStatus.DELIVERED,
          ]),
  
          paymentStatus: faker.helpers.arrayElement([
            PaymentStatus.PAID,
            PaymentStatus.PENDING,
            PaymentStatus.REFUNDED,
          ]),
  
          trackingNumber: faker.string.alphanumeric({
            length: 12,
            casing: "upper",
          }),
  
          shippingAddress: `${customer.address}, ${customer.city}, ${customer.state}, ${customer.country} - ${customer.pincode}`,
  
          orderedAt: faker.date.recent({
            days: 90,
          }),
        },
      });
  
      createdOrders.push(order);
    }
  
    console.log(`✅ Successfully seeded ${createdOrders.length} orders.`);
  
    return createdOrders;
  }