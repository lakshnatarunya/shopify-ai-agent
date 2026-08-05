import { NextResponse } from "next/server";
import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import { CUSTOMER_COOKIE, getSessionCustomerId } from "@/app/lib/session";

function clearCustomerCookie(response: NextResponse) {
  response.cookies.set(CUSTOMER_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 0,
  });
}

export async function GET() {
  try {
    const customerId = await getSessionCustomerId();

    if (!customerId) {
      return NextResponse.json({ customer: null });
    }

    const customer = await prisma.customer.findUnique({
      where: { id: BigInt(customerId) },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
      },
    });

    if (!customer) {
      const response = NextResponse.json({ customer: null });
      clearCustomerCookie(response);
      return response;
    }

    return NextResponse.json({
      customer: serialize(customer),
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to read session." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { message: "Please enter an email address." },
        { status: 400 }
      );
    }

    const customer = await prisma.customer.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
      },
    });

    if (!customer) {
      return NextResponse.json(
        {
          message:
            "Customer not found. Please use one of the existing customer email addresses.",
        },
        { status: 404 }
      );
    }

    const serialized = serialize<{
      id: string;
      firstName: string;
      lastName: string;
      email: string;
    }>(customer);

    const response = NextResponse.json({
      customer: serialized,
      redirectTo: "/dashboard",
    });

    response.cookies.set(CUSTOMER_COOKIE, serialized.id, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 30,
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to identify customer." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const response = NextResponse.json({ ok: true });
    clearCustomerCookie(response);
    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to clear session." },
      { status: 500 }
    );
  }
}
