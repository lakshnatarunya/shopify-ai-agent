import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const customers = await prisma.customer.findMany({
      take: 20,
    });

    const serializedCustomers = JSON.parse(
      JSON.stringify(customers, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedCustomers);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch customers.",
      },
      {
        status: 500,
      }
    );
  }
}