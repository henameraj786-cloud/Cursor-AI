"use client";

import { orders } from "@/lib/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";

const statusStyles = {
  delivered: {
    bg: "bg-[#30d158]/10",
    text: "text-[#30d158]",
    dot: "bg-[#30d158]",
  },
  shipped: {
    bg: "bg-[#2997ff]/10",
    text: "text-[#2997ff]",
    dot: "bg-[#2997ff]",
  },
  processing: {
    bg: "bg-[#ff9f0a]/10",
    text: "text-[#ff9f0a]",
    dot: "bg-[#ff9f0a]",
  },
  cancelled: {
    bg: "bg-[#ff453a]/10",
    text: "text-[#ff453a]",
    dot: "bg-[#ff453a]",
  },
};

export default function RecentOrders() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white/90">
            Recent Orders
          </h3>
          <p className="text-sm text-white/40 mt-0.5">Latest transactions</p>
        </div>
        <button className="text-sm text-[#2997ff] hover:text-[#2997ff]/80 transition-colors font-medium">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {orders.slice(0, 5).map((order) => {
          const style = statusStyles[order.status];
          return (
            <div
              key={order.id}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.02] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] flex items-center justify-center flex-shrink-0 border border-white/[0.06]">
                <span className="text-xs font-semibold text-white/60">
                  {order.avatar}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white/80 truncate">
                  {order.customer}
                </p>
                <p className="text-xs text-white/30 truncate">
                  {order.product}
                </p>
              </div>

              <div className="text-right flex-shrink-0">
                <p className="text-sm font-semibold text-white/80">
                  {formatCurrency(order.amount)}
                </p>
                <div className="flex items-center justify-end gap-1.5 mt-0.5">
                  <div className={cn("w-1.5 h-1.5 rounded-full", style.dot)} />
                  <span className={cn("text-xs capitalize", style.text)}>
                    {order.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
