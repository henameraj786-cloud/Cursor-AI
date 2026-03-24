"use client";

import {
  User,
  Bell,
  Shield,
  Palette,
  Globe,
  CreditCard,
  Mail,
  Smartphone,
  ChevronRight,
  Check,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const settingSections = [
  {
    title: "Account",
    icon: User,
    items: [
      {
        label: "Profile Information",
        description: "Update your name, email, and photo",
        action: "edit",
      },
      {
        label: "Password & Security",
        description: "Manage passwords and 2FA",
        action: "edit",
      },
      {
        label: "Login Sessions",
        description: "3 active sessions",
        action: "view",
      },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      {
        label: "Email Notifications",
        description: "Order updates and promotions",
        action: "toggle",
        enabled: true,
      },
      {
        label: "Push Notifications",
        description: "Real-time alerts",
        action: "toggle",
        enabled: true,
      },
      {
        label: "SMS Alerts",
        description: "Critical order notifications",
        action: "toggle",
        enabled: false,
      },
    ],
  },
  {
    title: "Appearance",
    icon: Palette,
    items: [
      {
        label: "Dark Mode",
        description: "Currently active",
        action: "toggle",
        enabled: true,
      },
      {
        label: "Compact Mode",
        description: "Reduce spacing in tables",
        action: "toggle",
        enabled: false,
      },
    ],
  },
  {
    title: "Billing",
    icon: CreditCard,
    items: [
      {
        label: "Payment Method",
        description: "Visa ending in 4242",
        action: "edit",
      },
      {
        label: "Billing History",
        description: "View past invoices",
        action: "view",
      },
      {
        label: "Plan",
        description: "Enterprise — $299/mo",
        action: "edit",
      },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Header */}
      <div>
        <p className="text-white/40 text-sm font-medium mb-1">Preferences</p>
        <h1 className="text-3xl font-bold tracking-tight text-gradient">
          Settings
        </h1>
      </div>

      {/* Profile Banner */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2997ff] to-[#bf5af2] flex items-center justify-center">
            <span className="text-xl font-bold text-white">JD</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white/90">John Doe</h2>
            <p className="text-sm text-white/40 mt-0.5">
              john.doe@luxebook.com
            </p>
            <p className="text-xs text-white/20 mt-1">Admin · Joined Jan 2024</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-white/[0.06] border border-white/[0.08] text-white/60 text-sm hover:bg-white/[0.1] transition-all">
            Edit Profile
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-4">
        {settingSections.map((section) => (
          <div key={section.title} className="glass-card overflow-hidden">
            <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
              <section.icon size={16} className="text-[#2997ff]" />
              <h3 className="text-sm font-semibold text-white/70">
                {section.title}
              </h3>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {section.items.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-medium text-white/80">
                      {item.label}
                    </p>
                    <p className="text-xs text-white/30 mt-0.5">
                      {item.description}
                    </p>
                  </div>
                  {item.action === "toggle" ? (
                    <div
                      className={cn(
                        "w-11 h-6 rounded-full p-0.5 transition-all cursor-pointer",
                        (item as any).enabled
                          ? "bg-[#30d158]"
                          : "bg-white/[0.1]"
                      )}
                    >
                      <div
                        className={cn(
                          "w-5 h-5 rounded-full bg-white shadow-sm transition-all",
                          (item as any).enabled
                            ? "translate-x-5"
                            : "translate-x-0"
                        )}
                      />
                    </div>
                  ) : (
                    <ChevronRight
                      size={16}
                      className="text-white/20"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Danger Zone */}
      <div className="glass-card overflow-hidden border-[#ff453a]/20">
        <div className="flex items-center gap-3 px-6 py-4 border-b border-white/[0.06]">
          <Shield size={16} className="text-[#ff453a]" />
          <h3 className="text-sm font-semibold text-[#ff453a]/70">
            Danger Zone
          </h3>
        </div>
        <div className="px-6 py-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-white/80">
              Delete Account
            </p>
            <p className="text-xs text-white/30 mt-0.5">
              Permanently delete your account and all data
            </p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-[#ff453a]/10 border border-[#ff453a]/20 text-[#ff453a] text-sm font-medium hover:bg-[#ff453a]/20 transition-all">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
