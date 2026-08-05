import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const wishlists = await prisma.wishlist.findMany({
      take: 20,
      include: {
        customer: true,
        product: true,
      },
    });

    const serializedWishlists = JSON.parse(
      JSON.stringify(wishlists, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedWishlists);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch wishlists.",
      },
      {
        status: 500,
      }
    );
  }
}