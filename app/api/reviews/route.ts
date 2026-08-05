import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const reviews = await prisma.review.findMany({
      take: 20,
      include: {
        customer: true,
        product: true,
      },
    });

    const serializedReviews = JSON.parse(
      JSON.stringify(reviews, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedReviews);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch reviews.",
      },
      {
        status: 500,
      }
    );
  }
}