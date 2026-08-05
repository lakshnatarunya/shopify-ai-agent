import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const orderItems = await prisma.orderItem.findMany({
      take: 20,
      include: {
        order: true,
        product: true,
      },
    });

    const serializedOrderItems = JSON.parse(
      JSON.stringify(orderItems, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedOrderItems);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch order items.",
      },
      {
        status: 500,
      }
    );
  }
}