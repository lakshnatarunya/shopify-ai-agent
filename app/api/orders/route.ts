import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      take: 20,
      include: {
        customer: true,
      },
    });

    const serializedOrders = JSON.parse(
      JSON.stringify(orders, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedOrders);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch orders.",
      },
      {
        status: 500,
      }
    );
  }
}