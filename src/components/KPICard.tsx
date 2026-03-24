"use client";

import { cn } from "@/lib/utils";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  gradient: string;
  delay?: number;
}

export default function KPICard({
  title,
  value,
  change,
  icon: Icon,
  gradient,
  delay = 0,
}: KPICardProps) {
  const isPositive = change >= 0;

  return (
    <div
      className="glass-card p-6 group relative overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div
        className={cn(
          "absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-[0.07] blur-2xl transition-opacity duration-500 group-hover:opacity-[0.12]",
          `bg-gradient-to-br ${gradient}`
        )}
      />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div
            className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center",
              "bg-gradient-to-br",
              gradient
            )}
          >
            <Icon size={18} className="text-white" />
          </div>
          <div
            className={cn(
              "flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium",
              isPositive
                ? "bg-[#30d158]/10 text-[#30d158]"
                : "bg-[#ff453a]/10 text-[#ff453a]"
            )}
          >
            {isPositive ? (
              <TrendingUp size={12} />
            ) : (
              <TrendingDown size={12} />
            )}
            {Math.abs(change)}%
          </div>
        </div>

        <p className="text-white/40 text-sm mb-1">{title}</p>
        <p className="text-2xl font-semibold tracking-tight text-white/90">
          {value}
        </p>
      </div>
    </div>
  );
}
