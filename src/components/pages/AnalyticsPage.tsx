"use client";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from "recharts";
import {
  dailySalesData,
  trafficData,
  regionData,
  monthlyTrend,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Globe, TrendingUp, Eye, MousePointerClick } from "lucide-react";

const ChartTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1c1c24] border border-white/[0.08] rounded-xl px-4 py-3 shadow-xl">
        <p className="text-white/50 text-xs mb-2">{label}</p>
        {payload.map((entry: any, i: number) => (
          <p key={i} className="text-sm" style={{ color: entry.color }}>
            <span className="text-white/50">{entry.name}: </span>
            <span className="font-semibold">
              {typeof entry.value === "number" && entry.value > 1000
                ? `$${(entry.value / 1000).toFixed(0)}K`
                : entry.value}
            </span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const analyticsKPIs = [
  {
    label: "Page Views",
    value: "284K",
    change: "+18.2%",
    icon: Eye,
    color: "text-[#2997ff]",
  },
  {
    label: "Conversion Rate",
    value: "3.24%",
    change: "+0.8%",
    icon: MousePointerClick,
    color: "text-[#30d158]",
  },
  {
    label: "Avg. Order Value",
    value: "$2,147",
    change: "+5.3%",
    icon: TrendingUp,
    color: "text-[#bf5af2]",
  },
  {
    label: "Global Reach",
    value: "47 Countries",
    change: "+3",
    icon: Globe,
    color: "text-[#ff9f0a]",
  },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <p className="text-white/40 text-sm font-medium mb-1">Insights</p>
        <h1 className="text-3xl font-bold tracking-tight text-gradient">
          Analytics
        </h1>
      </div>

      {/* Analytics KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {analyticsKPIs.map((kpi) => (
          <div key={kpi.label} className="glass-card p-5">
            <div className="flex items-center gap-3 mb-3">
              <kpi.icon size={18} className={kpi.color} />
              <span className="text-sm text-white/40">{kpi.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-semibold text-white/90">
                {kpi.value}
              </span>
              <span className="text-sm text-[#30d158] font-medium">
                {kpi.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Sales Chart */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white/90">
              Daily Sales
            </h3>
            <p className="text-sm text-white/40 mt-0.5">This week</p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailySalesData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Bar
                  dataKey="sales"
                  name="Units"
                  fill="#2997ff"
                  radius={[6, 6, 0, 0]}
                  fillOpacity={0.8}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Product Line Trends */}
        <div className="glass-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white/90">
              Product Line Trends
            </h3>
            <p className="text-sm text-white/40 mt-0.5">
              Units sold by category
            </p>
          </div>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 12 }}
                />
                <Tooltip content={<ChartTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}
                />
                <Line
                  type="monotone"
                  dataKey="pro"
                  name="Pro"
                  stroke="#2997ff"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="air"
                  name="Air"
                  stroke="#30d158"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="ultra"
                  name="Ultra"
                  stroke="#bf5af2"
                  strokeWidth={2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="studio"
                  name="Studio"
                  stroke="#ff9f0a"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Traffic & Regions */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Traffic Sources */}
        <div className="glass-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white/90">
              Traffic Sources
            </h3>
            <p className="text-sm text-white/40 mt-0.5">
              Visitor acquisition channels
            </p>
          </div>
          <div className="space-y-4">
            {trafficData.map((source) => (
              <div key={source.source}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">{source.source}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-white/40">
                      {source.visitors.toLocaleString()} visits
                    </span>
                    <span className="text-sm font-semibold text-[#30d158]">
                      {source.conversion}%
                    </span>
                  </div>
                </div>
                <div className="h-1 bg-white/[0.04] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2997ff] to-[#64d2ff]"
                    style={{
                      width: `${(source.visitors / 4521) * 100}%`,
                      opacity: 0.7,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Revenue */}
        <div className="glass-card p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white/90">
              Revenue by Region
            </h3>
            <p className="text-sm text-white/40 mt-0.5">
              Geographic distribution
            </p>
          </div>
          <div className="space-y-5">
            {regionData.map((region) => (
              <div key={region.region} className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white/70">
                      {region.region}
                    </span>
                    <span className="text-sm font-semibold text-white/80">
                      {formatCurrency(region.revenue)}
                    </span>
                  </div>
                  <div className="h-2 bg-white/[0.04] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#bf5af2] to-[#da8fff]"
                      style={{
                        width: `${region.percentage}%`,
                        opacity: 0.7,
                      }}
                    />
                  </div>
                </div>
                <span className="text-sm text-white/40 w-12 text-right">
                  {region.percentage}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-[#bf5af2]/10 to-[#2997ff]/10 border border-white/[0.06]">
            <p className="text-sm text-white/60">
              <span className="text-white/80 font-semibold">
                North America
              </span>{" "}
              leads with 42% of total revenue, growing 15% YoY.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
