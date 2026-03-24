"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Laptop,
  ShoppingCart,
  BarChart3,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Bell,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  activePage: string;
  onPageChange: (page: string) => void;
}

const navItems = [
  { id: "dashboard", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Products", icon: Laptop },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "customers", label: "Customers", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ activePage, onPageChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen z-50 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
        collapsed ? "w-[72px]" : "w-[260px]",
        "bg-[#0a0a0f]/80 backdrop-blur-xl border-r border-white/[0.06]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2997ff] to-[#bf5af2] flex items-center justify-center flex-shrink-0">
            <Sparkles size={16} className="text-white" />
          </div>
          {!collapsed && (
            <span className="text-[15px] font-semibold tracking-tight text-white/90 whitespace-nowrap overflow-hidden">
              LuxeBook
            </span>
          )}
        </div>
      </div>

      {/* Search */}
      {!collapsed && (
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/30 text-sm">
            <Search size={14} />
            <span>Search...</span>
            <span className="ml-auto text-[11px] bg-white/[0.06] px-1.5 py-0.5 rounded">
              ⌘K
            </span>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 py-2 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white/[0.08] text-white shadow-lg shadow-black/20"
                  : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
              )}
            >
              <item.icon
                size={18}
                className={cn(
                  "flex-shrink-0 transition-colors",
                  isActive ? "text-[#2997ff]" : ""
                )}
              />
              {!collapsed && <span>{item.label}</span>}
              {isActive && !collapsed && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#2997ff]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-white/[0.06] p-3 space-y-2">
        {/* Notification */}
        {!collapsed && (
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gradient-to-r from-[#2997ff]/10 to-[#bf5af2]/10 border border-white/[0.06]">
            <Bell size={16} className="text-[#2997ff] flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/70 truncate">
                3 new orders
              </p>
              <p className="text-[11px] text-white/30">Just now</p>
            </div>
          </div>
        )}

        {/* User */}
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2997ff] to-[#bf5af2] flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-white">JD</span>
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white/80 truncate">
                John Doe
              </p>
              <p className="text-[11px] text-white/30">Admin</p>
            </div>
          )}
        </div>

        {/* Collapse */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/[0.04] transition-all text-xs"
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <>
              <ChevronLeft size={14} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
