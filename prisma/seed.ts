import { seedCategories } from "./seeds/categories";
import { seedProducts } from "./seeds/products";
import { seedCustomers } from "./seeds/customers";
import { seedOrders } from "./seeds/orders";
import { seedOrderItems } from "./seeds/orderItems";
import { seedReviews } from "./seeds/reviews";
import { seedWishlists } from "./seeds/wishlists";
import { seedFAQs } from "./seeds/faqs";

async function main() {
  console.log("🌱 Starting database seeding...\n");

  await seedCategories();
  await seedProducts();
  await seedCustomers();
  await seedOrders();
  await seedOrderItems();
  await seedReviews();
  await seedWishlists();
  await seedFAQs();

  console.log("\n🎉 Database seeding completed successfully!");
}

main()
  .then(() => {
    console.log("✅ All seed files executed successfully.");
  })
  .catch((error) => {
    console.error("❌ Error while seeding database:");
    console.error(error);
    process.exit(1);
  });