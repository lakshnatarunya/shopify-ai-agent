import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

const brands = [
  "Apple",
  "Samsung",
  "Sony",
  "Nike",
  "Adidas",
  "Puma",
  "Dell",
  "HP",
  "Lenovo",
  "Boat",
  "JBL",
  "Levi's",
  "Zara",
  "H&M",
  "IKEA",
];

const productNames = [
  "Wireless Earbuds",
  "Gaming Mouse",
  "Mechanical Keyboard",
  "Smart Watch",
  "Bluetooth Speaker",
  "Laptop Backpack",
  "Cotton T-Shirt",
  "Slim Fit Jeans",
  "Running Shoes",
  "Hoodie",
  "Coffee Mug",
  "Office Chair",
  "Study Table",
  "LED Desk Lamp",
  "Hair Dryer",
  "Face Cleanser",
  "Yoga Mat",
  "Water Bottle",
  "Notebook",
  "Travel Bag",
];

export async function seedProducts() {
  console.log("📦 Seeding Products...");

  const categories = await prisma.category.findMany();

  if (categories.length === 0) {
    throw new Error(
      "No categories found. Please seed categories before products."
    );
  }

  const createdProducts = [];

  for (let i = 0; i < 150; i++) {
    const category =
      categories[Math.floor(Math.random() * categories.length)];

    const product = await prisma.product.create({
      data: {
        sku: `SKU-${faker.string.alphanumeric(8).toUpperCase()}`,

        name: faker.helpers.arrayElement(productNames),

        description: faker.commerce.productDescription(),

        brand: faker.helpers.arrayElement(brands),

        price: faker.number.float({
          min: 199,
          max: 99999,
          fractionDigits: 2,
        }),

        inventory: faker.number.int({
          min: 5,
          max: 200,
        }),

        imageUrl: faker.image.urlPicsumPhotos(),

        rating: faker.number.float({
          min: 3,
          max: 5,
          fractionDigits: 1,
        }),

        isActive: true,

        categoryId: category.id,
      },
    });

    createdProducts.push(product);
  }

  console.log(`✅ Successfully seeded ${createdProducts.length} products.`);

  return createdProducts;
}