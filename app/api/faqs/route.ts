import { NextResponse } from "next/server";
import prisma from "@/app/lib/prisma";

export async function GET() {
  try {
    const faqs = await prisma.fAQ.findMany({
      take: 20,
    });

    const serializedFaqs = JSON.parse(
      JSON.stringify(faqs, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return NextResponse.json(serializedFaqs);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Failed to fetch FAQs.",
      },
      {
        status: 500,
      }
    );
  }
}