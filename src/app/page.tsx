"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import DashboardPage from "@/components/pages/DashboardPage";
import ProductsPage from "@/components/pages/ProductsPage";
import OrdersPage from "@/components/pages/OrdersPage";
import AnalyticsPage from "@/components/pages/AnalyticsPage";
import CustomersPage from "@/components/pages/CustomersPage";
import SettingsPage from "@/components/pages/SettingsPage";
import Header from "@/components/Header";

const pages: Record<string, React.ComponentType> = {
  dashboard: DashboardPage,
  products: ProductsPage,
  orders: OrdersPage,
  analytics: AnalyticsPage,
  customers: CustomersPage,
  settings: SettingsPage,
};

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard");
  const PageComponent = pages[activePage] || DashboardPage;

  return (
    <div className="min-h-screen bg-black">
      <Sidebar activePage={activePage} onPageChange={setActivePage} />
      <main className="ml-[260px] min-h-screen transition-all duration-300">
        <Header activePage={activePage} />
        <div className="px-8 pb-8">
          <PageComponent />
        </div>
      </main>
    </div>
  );
}
