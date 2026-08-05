import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import LoginForm from "@/app/login/LoginForm";
import { serialize } from "@/app/lib/format";
import prisma from "@/app/lib/prisma";
import { getSessionCustomerId } from "@/app/lib/session";

export const metadata: Metadata = {
  title: "Identify Customer — Aether",
  description:
    "Identify your customer profile to unlock a personalized AI shopping dashboard.",
};

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const sessionId = await getSessionCustomerId();

  if (sessionId) {
    try {
      const existing = await prisma.customer.findUnique({
        where: { id: BigInt(sessionId) },
        select: { id: true },
      });
      if (existing) {
        redirect("/dashboard");
      }
    } catch {
      // Invalid session cookie — continue to login form
    }
  }

  const sampleCustomers = await prisma.customer.findMany({
    take: 3,
    orderBy: { id: "asc" },
    select: { email: true },
  });

  const sampleEmails = serialize<{ email: string }[]>(sampleCustomers).map(
    (customer) => customer.email
  );

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-0 mesh-hero" aria-hidden />
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl animate-assistant-glow"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex w-fit items-center gap-2.5 transition hover:opacity-80"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ink text-white">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 3.5c-2.8 2.4-4.5 5.2-4.5 8.2a4.5 4.5 0 0 0 9 0c0-3-1.7-5.8-4.5-8.2Z"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Aether
          </span>
        </Link>

        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">
          <div className="glass-panel rounded-[2rem] p-7 sm:p-8">
            <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent-soft/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-deep">
              Customer context
            </span>
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink">
              Welcome to Aether
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Enter your email to load your shopping profile. This identifies
              you for the AI Commerce Assistant — no password required.
            </p>

            <div className="mt-8">
              <LoginForm sampleEmails={sampleEmails} />
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-muted">
            Demo identification only · No signup · Existing customers only
          </p>
        </div>
      </div>
    </main>
  );
}
