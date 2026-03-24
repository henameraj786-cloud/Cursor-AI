export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  category: string;
  stock: number;
  sold: number;
  rating: number;
  color: string;
}

export interface Order {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: "delivered" | "shipped" | "processing" | "cancelled";
  date: string;
  avatar: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  avatar: string;
  totalSpent: number;
  orders: number;
  lastOrder: string;
  tier: "platinum" | "gold" | "silver";
}

export const products: Product[] = [
  {
    id: "LX-PRO-16",
    name: 'LuxeBook Pro 16"',
    subtitle: "M4 Pro · 36GB · 1TB SSD",
    price: 2499,
    image: "💻",
    category: "Pro",
    stock: 124,
    sold: 1847,
    rating: 4.9,
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: "LX-PRO-14",
    name: 'LuxeBook Pro 14"',
    subtitle: "M4 Pro · 24GB · 512GB SSD",
    price: 1999,
    image: "💻",
    category: "Pro",
    stock: 89,
    sold: 2134,
    rating: 4.8,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "LX-AIR-15",
    name: 'LuxeBook Air 15"',
    subtitle: "M4 · 16GB · 512GB SSD",
    price: 1299,
    image: "💻",
    category: "Air",
    stock: 256,
    sold: 3421,
    rating: 4.9,
    color: "from-teal-500/20 to-blue-500/20",
  },
  {
    id: "LX-AIR-13",
    name: 'LuxeBook Air 13"',
    subtitle: "M4 · 16GB · 256GB SSD",
    price: 1099,
    image: "💻",
    category: "Air",
    stock: 312,
    sold: 4587,
    rating: 4.7,
    color: "from-green-500/20 to-teal-500/20",
  },
  {
    id: "LX-ULTRA-16",
    name: 'LuxeBook Ultra 16"',
    subtitle: "M4 Ultra · 64GB · 2TB SSD",
    price: 3999,
    image: "💻",
    category: "Ultra",
    stock: 42,
    sold: 523,
    rating: 5.0,
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "LX-STUDIO",
    name: "LuxeBook Studio",
    subtitle: "M4 Max · 128GB · 4TB SSD",
    price: 5999,
    image: "🖥️",
    category: "Studio",
    stock: 18,
    sold: 234,
    rating: 5.0,
    color: "from-rose-500/20 to-red-500/20",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-7291",
    customer: "Alexander Chen",
    email: "alex.chen@email.com",
    product: 'LuxeBook Pro 16"',
    amount: 2499,
    status: "delivered",
    date: "2026-03-23",
    avatar: "AC",
  },
  {
    id: "ORD-7290",
    customer: "Sophia Williams",
    email: "sophia.w@email.com",
    product: 'LuxeBook Air 15"',
    amount: 1299,
    status: "shipped",
    date: "2026-03-23",
    avatar: "SW",
  },
  {
    id: "ORD-7289",
    customer: "Marcus Johnson",
    email: "m.johnson@email.com",
    product: 'LuxeBook Ultra 16"',
    amount: 3999,
    status: "processing",
    date: "2026-03-22",
    avatar: "MJ",
  },
  {
    id: "ORD-7288",
    customer: "Emma Rodriguez",
    email: "emma.r@email.com",
    product: 'LuxeBook Pro 14"',
    amount: 1999,
    status: "delivered",
    date: "2026-03-22",
    avatar: "ER",
  },
  {
    id: "ORD-7287",
    customer: "James Park",
    email: "j.park@email.com",
    product: "LuxeBook Studio",
    amount: 5999,
    status: "shipped",
    date: "2026-03-21",
    avatar: "JP",
  },
  {
    id: "ORD-7286",
    customer: "Isabella Martinez",
    email: "isabella.m@email.com",
    product: 'LuxeBook Air 13"',
    amount: 1099,
    status: "delivered",
    date: "2026-03-21",
    avatar: "IM",
  },
  {
    id: "ORD-7285",
    customer: "Oliver Thompson",
    email: "o.thompson@email.com",
    product: 'LuxeBook Pro 16"',
    amount: 2499,
    status: "cancelled",
    date: "2026-03-20",
    avatar: "OT",
  },
  {
    id: "ORD-7284",
    customer: "Ava Davis",
    email: "ava.d@email.com",
    product: 'LuxeBook Pro 14"',
    amount: 1999,
    status: "delivered",
    date: "2026-03-20",
    avatar: "AD",
  },
  {
    id: "ORD-7283",
    customer: "Liam Wilson",
    email: "liam.w@email.com",
    product: 'LuxeBook Air 15"',
    amount: 1299,
    status: "processing",
    date: "2026-03-19",
    avatar: "LW",
  },
  {
    id: "ORD-7282",
    customer: "Mia Anderson",
    email: "mia.a@email.com",
    product: 'LuxeBook Ultra 16"',
    amount: 3999,
    status: "delivered",
    date: "2026-03-19",
    avatar: "MA",
  },
];

export const customers: Customer[] = [
  {
    id: "CUS-001",
    name: "Alexander Chen",
    email: "alex.chen@email.com",
    avatar: "AC",
    totalSpent: 14997,
    orders: 6,
    lastOrder: "2026-03-23",
    tier: "platinum",
  },
  {
    id: "CUS-002",
    name: "Sophia Williams",
    email: "sophia.w@email.com",
    avatar: "SW",
    totalSpent: 8796,
    orders: 4,
    lastOrder: "2026-03-23",
    tier: "gold",
  },
  {
    id: "CUS-003",
    name: "Marcus Johnson",
    email: "m.johnson@email.com",
    avatar: "MJ",
    totalSpent: 11998,
    orders: 3,
    lastOrder: "2026-03-22",
    tier: "platinum",
  },
  {
    id: "CUS-004",
    name: "Emma Rodriguez",
    email: "emma.r@email.com",
    avatar: "ER",
    totalSpent: 5998,
    orders: 3,
    lastOrder: "2026-03-22",
    tier: "gold",
  },
  {
    id: "CUS-005",
    name: "James Park",
    email: "j.park@email.com",
    avatar: "JP",
    totalSpent: 17997,
    orders: 5,
    lastOrder: "2026-03-21",
    tier: "platinum",
  },
  {
    id: "CUS-006",
    name: "Isabella Martinez",
    email: "isabella.m@email.com",
    avatar: "IM",
    totalSpent: 3297,
    orders: 3,
    lastOrder: "2026-03-21",
    tier: "silver",
  },
  {
    id: "CUS-007",
    name: "Oliver Thompson",
    email: "o.thompson@email.com",
    avatar: "OT",
    totalSpent: 2499,
    orders: 1,
    lastOrder: "2026-03-20",
    tier: "silver",
  },
  {
    id: "CUS-008",
    name: "Ava Davis",
    email: "ava.d@email.com",
    avatar: "AD",
    totalSpent: 7497,
    orders: 4,
    lastOrder: "2026-03-20",
    tier: "gold",
  },
];

export const revenueData = [
  { month: "Oct", revenue: 186000, orders: 94 },
  { month: "Nov", revenue: 245000, orders: 128 },
  { month: "Dec", revenue: 312000, orders: 156 },
  { month: "Jan", revenue: 278000, orders: 142 },
  { month: "Feb", revenue: 329000, orders: 168 },
  { month: "Mar", revenue: 412000, orders: 198 },
];

export const categoryData = [
  { name: "Pro", value: 45, revenue: 1856000, color: "#2997ff" },
  { name: "Air", value: 35, revenue: 1234000, color: "#30d158" },
  { name: "Ultra", value: 12, revenue: 987000, color: "#bf5af2" },
  { name: "Studio", value: 8, revenue: 654000, color: "#ff9f0a" },
];

export const dailySalesData = [
  { day: "Mon", sales: 42, revenue: 84000 },
  { day: "Tue", sales: 38, revenue: 76000 },
  { day: "Wed", sales: 55, revenue: 110000 },
  { day: "Thu", sales: 47, revenue: 94000 },
  { day: "Fri", sales: 62, revenue: 124000 },
  { day: "Sat", sales: 71, revenue: 142000 },
  { day: "Sun", sales: 53, revenue: 106000 },
];

export const trafficData = [
  { source: "Direct", visitors: 4521, conversion: 3.2 },
  { source: "Organic Search", visitors: 3892, conversion: 2.8 },
  { source: "Social Media", visitors: 2156, conversion: 1.9 },
  { source: "Email", visitors: 1847, conversion: 4.1 },
  { source: "Referral", visitors: 1234, conversion: 3.5 },
  { source: "Paid Ads", visitors: 2876, conversion: 2.4 },
];

export const regionData = [
  { region: "North America", revenue: 1890000, percentage: 42 },
  { region: "Europe", revenue: 1234000, percentage: 28 },
  { region: "Asia Pacific", revenue: 876000, percentage: 19 },
  { region: "Rest of World", revenue: 456000, percentage: 11 },
];

export const monthlyTrend = [
  { month: "Oct", pro: 72, air: 56, ultra: 18, studio: 8 },
  { month: "Nov", pro: 98, air: 78, ultra: 24, studio: 12 },
  { month: "Dec", pro: 112, air: 92, ultra: 32, studio: 16 },
  { month: "Jan", pro: 95, air: 84, ultra: 28, studio: 14 },
  { month: "Feb", pro: 108, air: 96, ultra: 36, studio: 18 },
  { month: "Mar", pro: 134, air: 118, ultra: 42, studio: 22 },
];
