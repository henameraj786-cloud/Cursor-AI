"use client";

import { customers } from "@/lib/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import {
  Search,
  Filter,
  UserPlus,
  Crown,
  Shield,
  Star,
  MoreHorizontal,
  Mail,
  ShoppingBag,
} from "lucide-react";

const tierConfig = {
  platinum: {
    label: "Platinum",
    bg: "bg-gradient-to-r from-[#bf5af2]/10 to-[#da8fff]/10",
    text: "text-[#bf5af2]",
    border: "border-[#bf5af2]/20",
    icon: Crown,
  },
  gold: {
    label: "Gold",
    bg: "bg-gradient-to-r from-[#ff9f0a]/10 to-[#ffc53d]/10",
    text: "text-[#ff9f0a]",
    border: "border-[#ff9f0a]/20",
    icon: Star,
  },
  silver: {
    label: "Silver",
    bg: "bg-gradient-to-r from-white/[0.04] to-white/[0.02]",
    text: "text-white/50",
    border: "border-white/[0.08]",
    icon: Shield,
  },
};

const customerStats = [
  { label: "Total Customers", value: "3,842" },
  { label: "Platinum Members", value: "456" },
  { label: "Avg. Lifetime Value", value: "$8,234" },
  { label: "Retention Rate", value: "94.2%" },
];

export default function CustomersPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-white/40 text-sm font-medium mb-1">
            Relationships
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">
            Customers
          </h1>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-[#2997ff] text-white text-sm font-medium hover:bg-[#2997ff]/90 transition-all flex items-center gap-2">
          <UserPlus size={16} />
          Add Customer
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {customerStats.map((stat) => (
          <div key={stat.label} className="glass-card p-5">
            <p className="text-sm text-white/40 mb-1">{stat.label}</p>
            <p className="text-2xl font-semibold text-white/90">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">
          <Search size={16} className="text-white/30" />
          <input
            type="text"
            placeholder="Search customers..."
            className="bg-transparent text-sm text-white/80 placeholder:text-white/30 outline-none w-full"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/50 text-sm hover:bg-white/[0.08] transition-all">
          <Filter size={14} />
          Filter
        </button>
      </div>

      {/* Customer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {customers.map((customer, i) => {
          const tier = tierConfig[customer.tier];
          const TierIcon = tier.icon;
          return (
            <div
              key={customer.id}
              className="glass-card p-6 relative overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/[0.08] to-white/[0.02] flex items-center justify-center border border-white/[0.08]">
                    <span className="text-sm font-bold text-white/60">
                      {customer.avatar}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white/90">
                      {customer.name}
                    </h3>
                    <p className="text-xs text-white/30 flex items-center gap-1.5 mt-0.5">
                      <Mail size={10} />
                      {customer.email}
                    </p>
                  </div>
                </div>
                <button className="p-1.5 rounded-lg hover:bg-white/[0.06] text-white/30 hover:text-white/60 transition-all">
                  <MoreHorizontal size={16} />
                </button>
              </div>

              <div className="flex items-center gap-2 mb-5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border",
                    tier.bg,
                    tier.text,
                    tier.border
                  )}
                >
                  <TierIcon size={12} />
                  {tier.label}
                </span>
                <span className="text-xs text-white/20">
                  {customer.id}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-center">
                  <p className="text-[11px] text-white/30 mb-0.5">Spent</p>
                  <p className="text-sm font-semibold text-white/80">
                    {formatCurrency(customer.totalSpent)}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-center">
                  <p className="text-[11px] text-white/30 mb-0.5">Orders</p>
                  <p className="text-sm font-semibold text-white/80">
                    {customer.orders}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] text-center">
                  <p className="text-[11px] text-white/30 mb-0.5">
                    Last Order
                  </p>
                  <p className="text-sm font-semibold text-white/80">
                    {formatDate(customer.lastOrder).split(",")[0]}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
