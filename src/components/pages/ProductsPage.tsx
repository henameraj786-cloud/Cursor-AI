"use client";

import { products } from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";
import { Plus, Search, Filter, Star, Package, TrendingUp } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-white/40 text-sm font-medium mb-1">Catalog</p>
          <h1 className="text-3xl font-bold tracking-tight text-gradient">
            Products
          </h1>
        </div>
        <button className="px-4 py-2.5 rounded-xl bg-[#2997ff] text-white text-sm font-medium hover:bg-[#2997ff]/90 transition-all flex items-center gap-2">
          <Plus size={16} />
          Add Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/30">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent text-sm text-white/80 placeholder:text-white/30 outline-none w-full"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/50 text-sm hover:bg-white/[0.08] transition-all">
          <Filter size={14} />
          Filter
        </button>
        {["All", "Pro", "Air", "Ultra", "Studio"].map((cat) => (
          <button
            key={cat}
            className={cn(
              "px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
              cat === "All"
                ? "bg-white/[0.08] text-white"
                : "text-white/30 hover:text-white/60 hover:bg-white/[0.04]"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((product, i) => (
          <div
            key={product.id}
            className="glass-card overflow-hidden group"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            {/* Product Visual */}
            <div
              className={cn(
                "relative h-48 flex items-center justify-center bg-gradient-to-br",
                product.color,
                "border-b border-white/[0.06]"
              )}
            >
              <span className="text-6xl group-hover:scale-110 transition-transform duration-500">
                {product.image}
              </span>
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/[0.1]">
                <Star size={12} className="text-[#ff9f0a] fill-[#ff9f0a]" />
                <span className="text-xs font-medium text-white/80">
                  {product.rating}
                </span>
              </div>
              <div className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/[0.1] text-xs font-medium text-white/70">
                {product.category}
              </div>
            </div>

            {/* Product Info */}
            <div className="p-5">
              <h3 className="text-base font-semibold text-white/90 mb-1">
                {product.name}
              </h3>
              <p className="text-sm text-white/40 mb-4">{product.subtitle}</p>

              <div className="flex items-center justify-between mb-4">
                <span className="text-xl font-bold text-white/90">
                  {formatCurrency(product.price)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                  <Package size={14} className="text-white/30" />
                  <div>
                    <p className="text-[11px] text-white/30">In Stock</p>
                    <p className="text-sm font-semibold text-white/70">
                      {product.stock}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.04]">
                  <TrendingUp size={14} className="text-white/30" />
                  <div>
                    <p className="text-[11px] text-white/30">Sold</p>
                    <p className="text-sm font-semibold text-white/70">
                      {product.sold.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
