"use client";

import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  ArrowUpRight,
} from "lucide-react";
import KPICard from "@/components/KPICard";
import RevenueChart from "@/components/RevenueChart";
import CategoryBreakdown from "@/components/CategoryBreakdown";
import RecentOrders from "@/components/RecentOrders";
import TopProducts from "@/components/TopProducts";

const kpis = [
  {
    title: "Total Revenue",
    value: "$1.76M",
    change: 12.5,
    icon: DollarSign,
    gradient: "from-[#2997ff] to-[#64d2ff]",
  },
  {
    title: "Total Orders",
    value: "886",
    change: 8.2,
    icon: ShoppingCart,
    gradient: "from-[#30d158] to-[#63e6be]",
  },
  {
    title: "Products Sold",
    value: "12,746",
    change: 15.3,
    icon: Package,
    gradient: "from-[#bf5af2] to-[#da8fff]",
  },
  {
    title: "Active Customers",
    value: "3,842",
    change: -2.1,
    icon: Users,
    gradient: "from-[#ff9f0a] to-[#ffc53d]",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-white/40 text-sm font-medium mb-1">
            Welcome back, John
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">
            Dashboard Overview
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/60 text-sm hover:bg-white/[0.08] transition-all">
            Export
          </button>
          <button className="px-4 py-2 rounded-xl bg-[#2997ff] text-white text-sm font-medium hover:bg-[#2997ff]/90 transition-all flex items-center gap-2">
            <ArrowUpRight size={14} />
            View Reports
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <KPICard key={kpi.title} {...kpi} delay={i * 100} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <CategoryBreakdown />
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <RecentOrders />
        <TopProducts />
      </div>
    </div>
  );
}
