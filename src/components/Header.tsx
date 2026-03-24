"use client";

import { Bell, Search, Moon, Sun } from "lucide-react";

interface HeaderProps {
  activePage: string;
}

export default function Header({ activePage }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 flex items-center justify-between px-8 bg-black/60 backdrop-blur-xl border-b border-white/[0.04]">
      <div className="flex items-center gap-3">
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] w-[280px]">
          <Search size={14} className="text-white/30" />
          <input
            type="text"
            placeholder="Search anything..."
            className="bg-transparent text-sm text-white/80 placeholder:text-white/30 outline-none w-full"
          />
          <kbd className="text-[10px] bg-white/[0.06] px-1.5 py-0.5 rounded text-white/20 font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="relative p-2.5 rounded-xl hover:bg-white/[0.04] text-white/40 hover:text-white/70 transition-all">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#ff453a] rounded-full" />
        </button>
        <div className="w-px h-6 bg-white/[0.06] mx-1" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-white/70">John Doe</p>
            <p className="text-[11px] text-white/30">Admin</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2997ff] to-[#bf5af2] flex items-center justify-center ring-2 ring-white/[0.06]">
            <span className="text-xs font-semibold text-white">JD</span>
          </div>
        </div>
      </div>
    </header>
  );
}
