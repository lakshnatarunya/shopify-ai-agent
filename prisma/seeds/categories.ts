import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../app/generated/prisma/client";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

const categoryData = [
  {
    name: "Electronics",
    description: "Smartphones, laptops, gadgets and electronic accessories",
  },
  {
    name: "Fashion",
    description: "Men's and women's clothing, footwear and fashion accessories",
  },
  {
    name: "Home & Kitchen",
    description: "Furniture, kitchen appliances and home essentials",
  },
  {
    name: "Beauty",
    description: "Skincare, cosmetics and personal care products",
  },
  {
    name: "Books",
    description: "Books across multiple genres and categories",
  },
  {
    name: "Sports",
    description: "Fitness equipment, outdoor and sporting goods",
  },
  {
    name: "Toys",
    description: "Toys, games and educational products for children",
  },
  {
    name: "Groceries",
    description: "Daily essentials, snacks, beverages and groceries",
  },
  {
    name: "Furniture",
    description: "Indoor and outdoor furniture for home and office",
  },
  {
    name: "Accessories",
    description: "Bags, wallets, watches and lifestyle accessories",
  },
];

export async function seedCategories() {
  console.log("📂 Seeding Categories...");

  const categories = [];

  try {
    for (const category of categoryData) {
      const createdCategory = await prisma.category.upsert({
        where: {
          name: category.name,
        },
        update: {
          description: category.description,
        },
        create: {
          name: category.name,
          description: category.description,
        },
      });

      categories.push(createdCategory);
    }

    console.log(`✅ Successfully seeded ${categories.length} categories.`);

    return categories;
  } catch (error) {
    console.error("❌ Error seeding categories:", error);
    throw error;
  }
}