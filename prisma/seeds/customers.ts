import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});
export async function seedCustomers() {
  console.log("👥 Seeding Customers...");

  const createdCustomers = [];

  for (let i = 0; i < 50; i++) {
    const customer = await prisma.customer.create({
      data: {
        firstName: faker.person.firstName(),

        lastName: faker.person.lastName(),

        email: `customer${i}_${faker.internet.username().toLowerCase()}@example.com`,

        phone: faker.phone.number({ style: "international" }),

        address: faker.location.streetAddress(),

        city: faker.location.city(),

        state: faker.location.state(),

        country: faker.location.country(),

        pincode: faker.location.zipCode(),
      },
    });

    createdCustomers.push(customer);
  }

  console.log(
    `✅ Successfully seeded ${createdCustomers.length} customers.`
  );

  return createdCustomers;
}