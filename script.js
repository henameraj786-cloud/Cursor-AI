/* ═══════════════════════════════════════════
   LuxeBook Dashboard — JavaScript
   ═══════════════════════════════════════════ */

// ─── Data ───

const products = [
  { id: "LX-PRO-16", name: 'LuxeBook Pro 16"', subtitle: "M4 Pro · 36GB · 1TB SSD", price: 2499, image: "💻", category: "Pro", stock: 124, sold: 1847, rating: 4.9, gradient: "linear-gradient(135deg, rgba(41,151,255,0.2), rgba(191,90,242,0.2))" },
  { id: "LX-PRO-14", name: 'LuxeBook Pro 14"', subtitle: "M4 Pro · 24GB · 512GB SSD", price: 1999, image: "💻", category: "Pro", stock: 89, sold: 2134, rating: 4.8, gradient: "linear-gradient(135deg, rgba(191,90,242,0.2), rgba(255,55,95,0.2))" },
  { id: "LX-AIR-15", name: 'LuxeBook Air 15"', subtitle: "M4 · 16GB · 512GB SSD", price: 1299, image: "💻", category: "Air", stock: 256, sold: 3421, rating: 4.9, gradient: "linear-gradient(135deg, rgba(100,210,255,0.2), rgba(41,151,255,0.2))" },
  { id: "LX-AIR-13", name: 'LuxeBook Air 13"', subtitle: "M4 · 16GB · 256GB SSD", price: 1099, image: "💻", category: "Air", stock: 312, sold: 4587, rating: 4.7, gradient: "linear-gradient(135deg, rgba(48,209,88,0.2), rgba(100,210,255,0.2))" },
  { id: "LX-ULTRA-16", name: 'LuxeBook Ultra 16"', subtitle: "M4 Ultra · 64GB · 2TB SSD", price: 3999, image: "💻", category: "Ultra", stock: 42, sold: 523, rating: 5.0, gradient: "linear-gradient(135deg, rgba(255,159,10,0.2), rgba(255,149,0,0.2))" },
  { id: "LX-STUDIO", name: "LuxeBook Studio", subtitle: "M4 Max · 128GB · 4TB SSD", price: 5999, image: "🖥️", category: "Studio", stock: 18, sold: 234, rating: 5.0, gradient: "linear-gradient(135deg, rgba(255,55,95,0.2), rgba(255,69,58,0.2))" },
];

const orders = [
  { id: "ORD-7291", customer: "Alexander Chen", email: "alex.chen@email.com", product: 'LuxeBook Pro 16"', amount: 2499, status: "delivered", date: "2026-03-23", avatar: "AC" },
  { id: "ORD-7290", customer: "Sophia Williams", email: "sophia.w@email.com", product: 'LuxeBook Air 15"', amount: 1299, status: "shipped", date: "2026-03-23", avatar: "SW" },
  { id: "ORD-7289", customer: "Marcus Johnson", email: "m.johnson@email.com", product: 'LuxeBook Ultra 16"', amount: 3999, status: "processing", date: "2026-03-22", avatar: "MJ" },
  { id: "ORD-7288", customer: "Emma Rodriguez", email: "emma.r@email.com", product: 'LuxeBook Pro 14"', amount: 1999, status: "delivered", date: "2026-03-22", avatar: "ER" },
  { id: "ORD-7287", customer: "James Park", email: "j.park@email.com", product: "LuxeBook Studio", amount: 5999, status: "shipped", date: "2026-03-21", avatar: "JP" },
  { id: "ORD-7286", customer: "Isabella Martinez", email: "isabella.m@email.com", product: 'LuxeBook Air 13"', amount: 1099, status: "delivered", date: "2026-03-21", avatar: "IM" },
  { id: "ORD-7285", customer: "Oliver Thompson", email: "o.thompson@email.com", product: 'LuxeBook Pro 16"', amount: 2499, status: "cancelled", date: "2026-03-20", avatar: "OT" },
  { id: "ORD-7284", customer: "Ava Davis", email: "ava.d@email.com", product: 'LuxeBook Pro 14"', amount: 1999, status: "delivered", date: "2026-03-20", avatar: "AD" },
  { id: "ORD-7283", customer: "Liam Wilson", email: "liam.w@email.com", product: 'LuxeBook Air 15"', amount: 1299, status: "processing", date: "2026-03-19", avatar: "LW" },
  { id: "ORD-7282", customer: "Mia Anderson", email: "mia.a@email.com", product: 'LuxeBook Ultra 16"', amount: 3999, status: "delivered", date: "2026-03-19", avatar: "MA" },
];

const customers = [
  { id: "CUS-001", name: "Alexander Chen", email: "alex.chen@email.com", avatar: "AC", totalSpent: 14997, orders: 6, lastOrder: "2026-03-23", tier: "platinum" },
  { id: "CUS-002", name: "Sophia Williams", email: "sophia.w@email.com", avatar: "SW", totalSpent: 8796, orders: 4, lastOrder: "2026-03-23", tier: "gold" },
  { id: "CUS-003", name: "Marcus Johnson", email: "m.johnson@email.com", avatar: "MJ", totalSpent: 11998, orders: 3, lastOrder: "2026-03-22", tier: "platinum" },
  { id: "CUS-004", name: "Emma Rodriguez", email: "emma.r@email.com", avatar: "ER", totalSpent: 5998, orders: 3, lastOrder: "2026-03-22", tier: "gold" },
  { id: "CUS-005", name: "James Park", email: "j.park@email.com", avatar: "JP", totalSpent: 17997, orders: 5, lastOrder: "2026-03-21", tier: "platinum" },
  { id: "CUS-006", name: "Isabella Martinez", email: "isabella.m@email.com", avatar: "IM", totalSpent: 3297, orders: 3, lastOrder: "2026-03-21", tier: "silver" },
  { id: "CUS-007", name: "Oliver Thompson", email: "o.thompson@email.com", avatar: "OT", totalSpent: 2499, orders: 1, lastOrder: "2026-03-20", tier: "silver" },
  { id: "CUS-008", name: "Ava Davis", email: "ava.d@email.com", avatar: "AD", totalSpent: 7497, orders: 4, lastOrder: "2026-03-20", tier: "gold" },
];

const categoryData = [
  { name: "Pro", value: 45, revenue: 1856000, color: "#2997ff" },
  { name: "Air", value: 35, revenue: 1234000, color: "#30d158" },
  { name: "Ultra", value: 12, revenue: 987000, color: "#bf5af2" },
  { name: "Studio", value: 8, revenue: 654000, color: "#ff9f0a" },
];

const revenueData = {
  labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
  revenue: [186000, 245000, 312000, 278000, 329000, 412000],
  orders: [94, 128, 156, 142, 168, 198],
};

const dailySalesData = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  sales: [42, 38, 55, 47, 62, 71, 53],
};

const monthlyTrend = {
  labels: ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"],
  pro: [72, 98, 112, 95, 108, 134],
  air: [56, 78, 92, 84, 96, 118],
  ultra: [18, 24, 32, 28, 36, 42],
  studio: [8, 12, 16, 14, 18, 22],
};

const trafficData = [
  { source: "Direct", visitors: 4521, conversion: 3.2 },
  { source: "Organic Search", visitors: 3892, conversion: 2.8 },
  { source: "Social Media", visitors: 2156, conversion: 1.9 },
  { source: "Email", visitors: 1847, conversion: 4.1 },
  { source: "Referral", visitors: 1234, conversion: 3.5 },
  { source: "Paid Ads", visitors: 2876, conversion: 2.4 },
];

const regionData = [
  { region: "North America", revenue: 1890000, percentage: 42 },
  { region: "Europe", revenue: 1234000, percentage: 28 },
  { region: "Asia Pacific", revenue: 876000, percentage: 19 },
  { region: "Rest of World", revenue: 456000, percentage: 11 },
];

// ─── Utilities ───

function formatCurrency(n) {
  return "$" + n.toLocaleString("en-US");
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function formatShortDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

// ─── Chart.js Global Defaults ───

Chart.defaults.color = "rgba(255,255,255,0.3)";
Chart.defaults.borderColor = "rgba(255,255,255,0.04)";
Chart.defaults.font.family = "'Inter', -apple-system, sans-serif";

// ─── Navigation ───

const sidebar = document.getElementById("sidebar");
const mainContent = document.getElementById("mainContent");
const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
const collapseBtn = document.getElementById("collapseBtn");

let chartsInitialized = false;

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const page = item.dataset.page;
    navItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");

    pages.forEach((p) => p.classList.remove("active"));
    const target = document.getElementById("page-" + page);
    if (target) {
      target.classList.add("active");
    }

    if (!chartsInitialized) {
      initCharts();
      chartsInitialized = true;
    }
  });
});

collapseBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

// ─── Populate Dashboard ───

function renderCategoryList() {
  const container = document.getElementById("categoryList");
  container.innerHTML = categoryData
    .map(
      (cat) => `
    <div class="category-item">
      <div class="category-item-header">
        <div class="category-item-left">
          <div class="category-dot" style="background:${cat.color}"></div>
          <span class="category-name">${cat.name}</span>
        </div>
        <div class="category-item-right">
          <span class="category-revenue">${formatCurrency(cat.revenue)}</span>
          <span class="category-pct">${cat.value}%</span>
        </div>
      </div>
      <div class="category-bar">
        <div class="category-bar-fill" style="width:${cat.value}%;background:${cat.color}"></div>
      </div>
    </div>
  `
    )
    .join("");
}

function renderRecentOrders() {
  const container = document.getElementById("recentOrdersList");
  container.innerHTML = orders
    .slice(0, 5)
    .map(
      (o) => `
    <div class="order-row">
      <div class="order-avatar">${o.avatar}</div>
      <div class="order-info">
        <p class="order-name">${o.customer}</p>
        <p class="order-product">${o.product}</p>
      </div>
      <div class="order-right">
        <p class="order-amount">${formatCurrency(o.amount)}</p>
        <div class="order-status status-${o.status}">
          <span class="status-dot"></span>
          <span class="status-text">${o.status}</span>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

function renderTopProducts() {
  const container = document.getElementById("topProductsList");
  const sorted = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);
  container.innerHTML = sorted
    .map(
      (p) => `
    <div class="product-row">
      <div class="product-img" style="background:${p.gradient}">${p.image}</div>
      <div class="product-info">
        <p class="product-name">${p.name}</p>
        <p class="product-sold">${p.sold.toLocaleString()} sold</p>
      </div>
      <div class="product-right">
        <p class="product-price">${formatCurrency(p.price)}</p>
        <div class="product-rating">
          <span class="star">★</span>
          <span>${p.rating}</span>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ─── Populate Products Page ───

function renderProductsGrid() {
  const container = document.getElementById("productsGrid");
  container.innerHTML = products
    .map(
      (p) => `
    <div class="product-card">
      <div class="product-card-visual" style="background:${p.gradient}">
        <span class="product-card-emoji">${p.image}</span>
        <div class="product-card-badge"><span class="star">★</span><span>${p.rating}</span></div>
        <div class="product-card-cat">${p.category}</div>
      </div>
      <div class="product-card-body">
        <p class="product-card-name">${p.name}</p>
        <p class="product-card-subtitle">${p.subtitle}</p>
        <p class="product-card-price">${formatCurrency(p.price)}</p>
        <div class="product-card-stats">
          <div class="product-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>
            <div>
              <p class="product-stat-label">In Stock</p>
              <p class="product-stat-value">${p.stock}</p>
            </div>
          </div>
          <div class="product-stat">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
            <div>
              <p class="product-stat-label">Sold</p>
              <p class="product-stat-value">${p.sold.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ─── Populate Orders Table ───

function renderOrdersTable() {
  const tbody = document.getElementById("ordersTableBody");
  const statusIcons = {
    delivered: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    shipped: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="13" x="6" y="4" rx="2"/><path d="m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7"/></svg>`,
    processing: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    cancelled: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`,
  };

  tbody.innerHTML = orders
    .map(
      (o) => `
    <tr>
      <td><span class="order-id">${o.id}</span></td>
      <td>
        <div class="table-customer">
          <div class="table-avatar">${o.avatar}</div>
          <div>
            <p class="table-customer-name">${o.customer}</p>
            <p class="table-customer-email">${o.email}</p>
          </div>
        </div>
      </td>
      <td><span class="table-product">${o.product}</span></td>
      <td><span class="table-amount">${formatCurrency(o.amount)}</span></td>
      <td><span class="table-status ${o.status}">${statusIcons[o.status]} ${o.status}</span></td>
      <td><span class="table-date">${formatDate(o.date)}</span></td>
      <td><button class="more-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button></td>
    </tr>
  `
    )
    .join("");
}

// ─── Populate Traffic & Region Lists ───

function renderTrafficList() {
  const container = document.getElementById("trafficList");
  const maxVisitors = Math.max(...trafficData.map((t) => t.visitors));
  container.innerHTML = trafficData
    .map(
      (t) => `
    <div class="traffic-item">
      <div class="traffic-item-header">
        <span class="traffic-source">${t.source}</span>
        <div class="traffic-item-right">
          <span class="traffic-visits">${t.visitors.toLocaleString()} visits</span>
          <span class="traffic-conversion">${t.conversion}%</span>
        </div>
      </div>
      <div class="traffic-bar">
        <div class="traffic-bar-fill" style="width:${(t.visitors / maxVisitors) * 100}%"></div>
      </div>
    </div>
  `
    )
    .join("");
}

function renderRegionList() {
  const container = document.getElementById("regionList");
  container.innerHTML = regionData
    .map(
      (r) => `
    <div class="region-item">
      <div class="region-item-main">
        <div class="region-item-header">
          <span class="region-name">${r.region}</span>
          <span class="region-revenue">${formatCurrency(r.revenue)}</span>
        </div>
        <div class="region-bar">
          <div class="region-bar-fill" style="width:${r.percentage}%"></div>
        </div>
      </div>
      <span class="region-pct">${r.percentage}%</span>
    </div>
  `
    )
    .join("");
}

// ─── Populate Customers Page ───

function renderCustomersGrid() {
  const container = document.getElementById("customersGrid");
  const tierIcons = {
    platinum: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/></svg>`,
    gold: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    silver: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  };

  container.innerHTML = customers
    .map(
      (c) => `
    <div class="customer-card">
      <div class="customer-card-top">
        <div class="customer-card-user">
          <div class="customer-avatar">${c.avatar}</div>
          <div>
            <p class="customer-name">${c.name}</p>
            <p class="customer-email">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              ${c.email}
            </p>
          </div>
        </div>
        <button class="more-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg></button>
      </div>
      <div style="margin-bottom:20px">
        <span class="customer-tier tier-${c.tier}">${tierIcons[c.tier]} ${c.tier.charAt(0).toUpperCase() + c.tier.slice(1)}</span>
        <span class="customer-id">${c.id}</span>
      </div>
      <div class="customer-stats">
        <div class="customer-stat">
          <p class="customer-stat-label">Spent</p>
          <p class="customer-stat-value">${formatCurrency(c.totalSpent)}</p>
        </div>
        <div class="customer-stat">
          <p class="customer-stat-label">Orders</p>
          <p class="customer-stat-value">${c.orders}</p>
        </div>
        <div class="customer-stat">
          <p class="customer-stat-label">Last Order</p>
          <p class="customer-stat-value">${formatShortDate(c.lastOrder)}</p>
        </div>
      </div>
    </div>
  `
    )
    .join("");
}

// ─── Initialize Charts ───

let revenueChart, dailySalesChart, trendChart;

function initCharts() {
  createRevenueChart();
  createDailySalesChart();
  createTrendChart();
}

function createRevenueChart() {
  const ctx = document.getElementById("revenueChart");
  if (!ctx) return;

  revenueChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: revenueData.labels,
      datasets: [
        {
          label: "Revenue",
          data: revenueData.revenue,
          borderColor: "#2997ff",
          backgroundColor: createGradient(ctx, "#2997ff", 0.3, 0),
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: "#2997ff",
          pointHoverBorderColor: "#fff",
          pointHoverBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: "index" },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#1c1c24",
          borderColor: "rgba(255,255,255,0.08)",
          borderWidth: 1,
          cornerRadius: 12,
          padding: 12,
          titleFont: { size: 12, weight: "400" },
          titleColor: "rgba(255,255,255,0.5)",
          bodyFont: { size: 14, weight: "600" },
          bodyColor: "white",
          callbacks: {
            label: (ctx) => "$" + (ctx.raw / 1000).toFixed(0) + "K",
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        y: {
          grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
          ticks: {
            font: { size: 12 },
            callback: (v) => "$" + v / 1000 + "K",
          },
        },
      },
    },
  });
}

function createDailySalesChart() {
  const ctx = document.getElementById("dailySalesChart");
  if (!ctx) return;

  dailySalesChart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: dailySalesData.labels,
      datasets: [
        {
          label: "Units Sold",
          data: dailySalesData.sales,
          backgroundColor: "rgba(41,151,255,0.7)",
          borderRadius: 6,
          borderSkipped: false,
          barThickness: 32,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#1c1c24",
          borderColor: "rgba(255,255,255,0.08)",
          borderWidth: 1,
          cornerRadius: 12,
          padding: 12,
          bodyFont: { size: 14, weight: "600" },
          bodyColor: "white",
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        y: {
          grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
          ticks: { font: { size: 12 } },
        },
      },
    },
  });
}

function createTrendChart() {
  const ctx = document.getElementById("trendChart");
  if (!ctx) return;

  trendChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: monthlyTrend.labels,
      datasets: [
        { label: "Pro", data: monthlyTrend.pro, borderColor: "#2997ff", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5 },
        { label: "Air", data: monthlyTrend.air, borderColor: "#30d158", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5 },
        { label: "Ultra", data: monthlyTrend.ultra, borderColor: "#bf5af2", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5 },
        { label: "Studio", data: monthlyTrend.studio, borderColor: "#ff9f0a", borderWidth: 2, tension: 0.4, pointRadius: 0, pointHoverRadius: 5 },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: "index" },
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "rgba(255,255,255,0.4)",
            font: { size: 12 },
            padding: 20,
            usePointStyle: true,
            pointStyleWidth: 8,
          },
        },
        tooltip: {
          backgroundColor: "#1c1c24",
          borderColor: "rgba(255,255,255,0.08)",
          borderWidth: 1,
          cornerRadius: 12,
          padding: 12,
          bodyFont: { size: 13, weight: "500" },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        y: {
          grid: { color: "rgba(255,255,255,0.04)", drawBorder: false },
          ticks: { font: { size: 12 } },
        },
      },
    },
  });
}

function createGradient(canvas, color, startAlpha, endAlpha) {
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, 280);
  gradient.addColorStop(0, color.replace(")", `,${startAlpha})`).replace("rgb", "rgba"));
  gradient.addColorStop(1, color.replace(")", `,${endAlpha})`).replace("rgb", "rgba"));

  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  const grad = ctx.createLinearGradient(0, 0, 0, 280);
  grad.addColorStop(0, `rgba(${r},${g},${b},${startAlpha})`);
  grad.addColorStop(1, `rgba(${r},${g},${b},${endAlpha})`);
  return grad;
}

// ─── Status Tab Interaction ───

document.querySelectorAll(".status-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".status-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
  });
});

// ─── Tab Pills Interaction ───

document.querySelectorAll(".tab-pills").forEach((group) => {
  group.querySelectorAll(".tab-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      group.querySelectorAll(".tab-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });
});

// ─── Period Tab Interaction ───

document.querySelectorAll(".period-tabs").forEach((group) => {
  group.querySelectorAll(".period-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      group.querySelectorAll(".period-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
});

// ─── Initialize Everything ───

function init() {
  renderCategoryList();
  renderRecentOrders();
  renderTopProducts();
  renderProductsGrid();
  renderOrdersTable();
  renderTrafficList();
  renderRegionList();
  renderCustomersGrid();

  requestAnimationFrame(() => {
    initCharts();
    chartsInitialized = true;
  });
}

document.addEventListener("DOMContentLoaded", init);
