import Link from "next/link";
import { formatPrice, getInitials } from "@/app/lib/format";
import type { DashboardCustomer, DashboardSummary } from "@/app/lib/dashboard";
import LogoutButton from "./LogoutButton";

type DashboardHeroProps = {
  customer: DashboardCustomer;
  summary: DashboardSummary;
};

export default function DashboardHero({
  customer,
  summary,
}: DashboardHeroProps) {
  const fullName = `${customer.firstName} ${customer.lastName}`;
  const location = [customer.city, customer.state, customer.country]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-ink text-white shadow-[0_30px_80px_-40px_rgba(11,18,32,0.7)]">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(45,212,191,0.28),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.18),transparent_35%),linear-gradient(160deg,#0b1220_0%,#123030_55%,#0b1220_100%)]"
        aria-hidden
      />
      <div className="relative flex flex-col gap-8 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
        <div className="flex items-start gap-4 sm:gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-300 to-accent-deep font-display text-xl font-semibold text-ink shadow-[0_12px_30px_-12px_rgba(45,212,191,0.7)] sm:h-20 sm:w-20 sm:text-2xl">
            {getInitials(customer.firstName, customer.lastName)}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-200/80">
              Personalized dashboard
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Welcome back, {customer.firstName}
            </h1>
            <p className="mt-2 text-sm text-white/70 sm:text-base">
              {customer.email}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/65">
              Good to see you, {fullName}. Your shopping history, wishlist, and
              AI assistant context are ready — {summary.totalOrders} orders and{" "}
              {formatPrice(summary.totalSpent)} spent so far.
            </p>
            {location ? (
              <p className="mt-3 text-xs text-white/45">{location}</p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-white/10 px-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/15"
          >
            Back to shop
          </Link>
          <LogoutButton />
        </div>
      </div>
    </section>
  );
}
