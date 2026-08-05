import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      take: 10,
    });

    const serializedProducts = JSON.parse(
      JSON.stringify(products, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedProducts);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch products.",
      },
      {
        status: 500,
      }
    );
  }
}