"use client";

import { products } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";

export default function TopProducts() {
  const sorted = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white/90">Top Products</h3>
          <p className="text-sm text-white/40 mt-0.5">Best sellers this quarter</p>
        </div>
      </div>

      <div className="space-y-4">
        {sorted.map((product, i) => (
          <div
            key={product.id}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/[0.02] transition-colors"
          >
            <div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br",
                product.color,
                "border border-white/[0.06]"
              )}
            >
              {product.image}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white/80 truncate">
                {product.name}
              </p>
              <p className="text-xs text-white/30">{product.sold.toLocaleString()} sold</p>
            </div>

            <div className="text-right flex-shrink-0">
              <p className="text-sm font-semibold text-white/80">
                {formatCurrency(product.price)}
              </p>
              <div className="flex items-center gap-0.5 justify-end mt-0.5">
                <span className="text-[#ff9f0a] text-xs">★</span>
                <span className="text-xs text-white/40">{product.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
