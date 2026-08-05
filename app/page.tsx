import AiAssistantPreview from "@/app/components/home/AiAssistantPreview";
import CatalogSection from "@/app/components/home/CatalogSection";
import Footer from "@/app/components/home/Footer";
import Hero from "@/app/components/home/Hero";
import Navbar from "@/app/components/home/Navbar";
import WhyChooseAi from "@/app/components/home/WhyChooseAi";
import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import type { Category, Product } from "@/app/lib/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [categoriesRaw, productsRaw] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true },
      include: {
        category: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { rating: "desc" },
      take: 48,
    }),
  ]);

  const categories = serialize<Category[]>(categoriesRaw);
  const products = serialize<Product[]>(productsRaw);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AiAssistantPreview />
        <CatalogSection categories={categories} products={products} />
        <WhyChooseAi />
      </main>
      <Footer />
    </>
  );
}
