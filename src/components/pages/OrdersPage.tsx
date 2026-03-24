"use client";

import { orders } from "@/lib/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import {
  Search,
  Filter,
  Download,
  ChevronDown,
  MoreHorizontal,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";

const statusConfig = {
  delivered: {
    bg: "bg-[#30d158]/10",
    text: "text-[#30d158]",
    border: "border-[#30d158]/20",
    icon: CheckCircle2,
    label: "Delivered",
  },
  shipped: {
    bg: "bg-[#2997ff]/10",
    text: "text-[#2997ff]",
    border: "border-[#2997ff]/20",
    icon: Truck,
    label: "Shipped",
  },
  processing: {
    bg: "bg-[#ff9f0a]/10",
    text: "text-[#ff9f0a]",
    border: "border-[#ff9f0a]/20",
    icon: Clock,
    label: "Processing",
  },
  cancelled: {
    bg: "bg-[#ff453a]/10",
    text: "text-[#ff453a]",
    border: "border-[#ff453a]/20",
    icon: XCircle,
    label: "Cancelled",
  },
};

const stats = [
  { label: "All Orders", value: "886", active: true },
  { label: "Delivered", value: "642", active: false },
  { label: "Shipped", value: "128", active: false },
  { label: "Processing", value: "89", active: false },
  { label: "Cancelled", value: "27", active: false },
];

export default function OrdersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-white/40 text-sm font-medium mb-1">Management</p>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">
            Orders
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/60 text-sm hover:bg-white/[0.08] transition-all">
            <Download size={14} />
            Export
          </button>
        </div>
      </div>

      {/* Status Tabs */}
      <div className="flex items-center gap-2">
        {stats.map((stat) => (
          <button
            key={stat.label}
            className={cn(
              "px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2",
              stat.active
                ? "bg-white/[0.08] text-white border border-white/[0.08]"
                : "text-white/30 hover:text-white/60 hover:bg-white/[0.04]"
            )}
          >
            {stat.label}
            <span
              className={cn(
                "px-2 py-0.5 rounded-full text-xs",
                stat.active ? "bg-[#2997ff]/20 text-[#2997ff]" : "bg-white/[0.04] text-white/30"
              )}
            >
              {stat.value}
            </span>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
          <Search size={16} className="text-white/30" />
          <input
            type="text"
            placeholder="Search orders by ID, customer, or product..."
            className="bg-transparent text-sm text-white/80 placeholder:text-white/30 outline-none w-full"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/50 text-sm hover:bg-white/[0.08] transition-all">
          <Filter size={14} />
          Filter
        </button>
      </div>

      {/* Orders Table */}
      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {[
                "Order ID",
                "Customer",
                "Product",
                "Amount",
                "Status",
                "Date",
                "",
              ].map((header) => (
                <th
                  key={header}
                  className="text-left px-6 py-4 text-xs font-semibold text-white/30 uppercase tracking-wider"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const config = statusConfig[order.status];
              const StatusIcon = config.icon;
              return (
                <tr
                  key={order.id}
                  className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-mono text-[#2997ff]">
                      {order.id}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] flex items-center justify-center border border-white/[0.06]">
                        <span className="text-[10px] font-semibold text-white/60">
                          {order.avatar}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white/80">
                          {order.customer}
                        </p>
                        <p className="text-xs text-white/30">{order.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-white/60">
                      {order.product}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-white/80">
                      {formatCurrency(order.amount)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border",
                        config.bg,
                        config.text,
                        config.border
                      )}
                    >
                      <StatusIcon size={12} />
                      {config.label}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-white/40">
                      {formatDate(order.date)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-white/60 transition-all">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-white/[0.06]">
          <p className="text-sm text-white/30">
            Showing <span className="text-white/60 font-medium">1-10</span> of{" "}
            <span className="text-white/60 font-medium">886</span> orders
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-sm text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all">
              Previous
            </button>
            {[1, 2, 3, "...", 89].map((page, i) => (
              <button
                key={i}
                className={cn(
                  "w-8 h-8 rounded-lg text-sm font-medium transition-all flex items-center justify-center",
                  page === 1
                    ? "bg-[#2997ff] text-white"
                    : "text-white/30 hover:text-white/60 hover:bg-white/[0.04]"
                )}
              >
                {page}
              </button>
            ))}
            <button className="px-3 py-1.5 rounded-lg text-sm text-white/60 hover:bg-white/[0.04] transition-all">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
