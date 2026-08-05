import { formatDate, formatPrice } from "@/app/lib/format";
import type { DashboardOrder } from "@/app/lib/dashboard";

type RecentOrdersProps = {
  orders: DashboardOrder[];
};

const statusStyles: Record<string, string> = {
  PENDING: "bg-amber-50 text-amber-800 ring-amber-100",
  PROCESSING: "bg-sky-50 text-sky-800 ring-sky-100",
  SHIPPED: "bg-indigo-50 text-indigo-800 ring-indigo-100",
  DELIVERED: "bg-emerald-50 text-emerald-800 ring-emerald-100",
  CANCELLED: "bg-rose-50 text-rose-800 ring-rose-100",
};

export default function RecentOrders({ orders }: RecentOrdersProps) {
  return (
    <section className="rounded-[1.75rem] border border-border bg-surface p-5 shadow-[0_16px_40px_-28px_rgba(11,18,32,0.3)] sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-deep">
            Orders
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Recent orders
          </h2>
        </div>
      </div>

      {orders.length === 0 ? (
        <EmptyState message="No orders yet for this customer." />
      ) : (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-[0.12em] text-muted">
                <th className="pb-3 font-semibold">Order</th>
                <th className="pb-3 font-semibold">Date</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-border/70 last:border-none"
                >
                  <td className="py-4">
                    <p className="font-semibold text-ink">{order.orderNumber}</p>
                    {order.trackingNumber ? (
                      <p className="mt-1 text-xs text-muted">
                        Track · {order.trackingNumber}
                      </p>
                    ) : null}
                  </td>
                  <td className="py-4 text-muted">{formatDate(order.orderedAt)}</td>
                  <td className="py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                        statusStyles[order.orderStatus] ??
                        "bg-slate-50 text-slate-700 ring-slate-100"
                      }`}
                    >
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="py-4 text-right font-semibold text-ink">
                    {formatPrice(order.totalAmount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="mt-5 rounded-2xl border border-dashed border-border bg-background px-4 py-10 text-center text-sm text-muted">
      {message}
    </div>
  );
}
