"use client";

import { categoryData } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function CategoryBreakdown() {
  return (
    <div className="glass-card p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white/90">
          Sales by Category
        </h3>
        <p className="text-sm text-white/40 mt-0.5">Product line breakdown</p>
      </div>

      <div className="space-y-5">
        {categoryData.map((cat) => (
          <div key={cat.name}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span className="text-sm font-medium text-white/70">
                  {cat.name}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-white/40">
                  {formatCurrency(cat.revenue)}
                </span>
                <span className="text-sm font-semibold text-white/80">
                  {cat.value}%
                </span>
              </div>
            </div>
            <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${cat.value}%`,
                  backgroundColor: cat.color,
                  opacity: 0.7,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-5 border-t border-white/[0.06]">
        <div className="flex items-center justify-between">
          <span className="text-sm text-white/40">Total Revenue</span>
          <span className="text-lg font-semibold text-white/90">
            {formatCurrency(
              categoryData.reduce((sum, c) => sum + c.revenue, 0)
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
