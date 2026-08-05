import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import AiAssistantPanel from "@/app/components/dashboard/AiAssistantPanel";
import DashboardHero from "@/app/components/dashboard/DashboardHero";
import InvalidSessionRedirect from "@/app/components/dashboard/InvalidSessionRedirect";
import RecentOrders from "@/app/components/dashboard/RecentOrders";
import Recommendations from "@/app/components/dashboard/Recommendations";
import ReviewsSection from "@/app/components/dashboard/ReviewsSection";
import SummaryCards from "@/app/components/dashboard/SummaryCards";
import WishlistSection from "@/app/components/dashboard/WishlistSection";
import { getDashboardData } from "@/app/lib/dashboard";
import { getSessionCustomerId } from "@/app/lib/session";

export const metadata: Metadata = {
  title: "Dashboard — Aether",
  description:
    "Your personalized Aether shopping dashboard and AI commerce assistant.",
};

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const customerId = await getSessionCustomerId();

  if (!customerId) {
    redirect("/login");
  }

  const data = await getDashboardData(customerId);

  if (!data) {
    return <InvalidSessionRedirect />;
  }

  const fullName = `${data.customer.firstName} ${data.customer.lastName}`;

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2.5">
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
          <nav className="flex items-center gap-4 text-sm font-medium text-muted">
            <Link href="/#featured-products" className="hover:text-ink">
              Shop
            </Link>
            <a href="#dashboard-ai" className="hover:text-ink">
              Ask AI
            </a>
            <span className="hidden rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-deep sm:inline">
              {data.customer.firstName}
            </span>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <DashboardHero customer={data.customer} summary={data.summary} />
        <SummaryCards summary={data.summary} />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <RecentOrders orders={data.recentOrders} />
          <WishlistSection items={data.wishlist} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <ReviewsSection reviews={data.reviews} />
          <div className="rounded-[1.75rem] border border-border bg-gradient-to-br from-accent-soft/60 to-white p-6 shadow-[0_16px_40px_-28px_rgba(15,118,110,0.3)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
              Next milestone
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">
              AI will use this profile
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Your orders, wishlist, reviews, and purchase categories are loaded
              as assistant context. When OpenAI is connected, answers will be
              grounded in this exact customer data — not a generic catalog.
            </p>
            <ul className="mt-5 space-y-2 text-sm text-ink">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Customer profile loaded
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Order & wishlist context ready
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Chat UI reserved below
              </li>
            </ul>
          </div>
        </div>

        <Recommendations products={data.recommendations} />
        <AiAssistantPanel customerName={fullName} aiContext={data.aiContext} />
      </div>
    </main>
  );
}
