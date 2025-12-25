import { 
  Dribbble, 
  Instagram, 
  Globe, 
  Chrome, 
  Twitter, 
  Layers,
  LucideIcon 
} from "lucide-react";

// --- Types ---

export interface User {
  id: string;
  name: string;
  avatar: string;
  initials?: string;
  role?: string;
}

export interface SalesStat {
  label: string;
  value: string | number;
  trend: "up" | "down" | "neutral";
  trendValue: string;
}

export interface PlatformMetric {
  name: string;
  revenue: number;
  percentage: number;
  icon: LucideIcon; // FIXED: Explicitly typed as a Lucide Component
  color: string;
  value?: number;
  isActive?: boolean;
}

export interface ReferrerData {
  name: string;
  amount: number;
  color: string;
  icon: LucideIcon; // FIXED
  active: boolean;
}

// --- Mock Database ---

export const currentUser = {
  name: "Admin User",
  avatar: "https://i.pravatar.cc/150?u=admin",
  role: "Founder",
};

export const kpiData = {
  revenue: {
    total: 528976.82,
    increaseAmount: 27335.09,
    percentage: 7.9,
    trend: "up",
    historyLabel: "vs prev. $501,641.73",
    historyPeriod: "Jun 1 - Aug 31, 2023",
  },
  topSales: {
    count: 72,
    lead: {
      name: "Mikasa",
      avatar: "https://i.pravatar.cc/150?u=mikasa",
    }
  },
  bestDeal: {
    amount: 42300,
    client: "Rolf Inc.",
    logoLetter: "R",
    color: "#EA580C", // Orange-600
  }
};

export const miniStats: SalesStat[] = [
  { label: "Deals", value: "256", trend: "down", trendValue: "5" },
  { label: "Value", value: "528k", trend: "up", trendValue: "7.9%" },
  { label: "Win rate", value: "44%", trend: "up", trendValue: "1.2%" },
];

// Data for the "Platform value" list (Left side of middle section)
export const platformPerformance: PlatformMetric[] = [
  { 
    name: "Dribbble", 
    revenue: 227459, 
    percentage: 43, 
    icon: Dribbble, 
    color: "#EA4C89" 
  },
  { 
    name: "Instagram", 
    revenue: 142823, 
    percentage: 27, 
    icon: Instagram, 
    color: "#E1306C" 
  },
  { 
    name: "Behance", 
    revenue: 89935, 
    percentage: 11, 
    icon: Globe, 
    color: "#3B82F6" 
  },
  { 
    name: "Google", 
    revenue: 37028, 
    percentage: 7, 
    icon: Chrome, 
    color: "#FBBC05" 
  },
];

// Data for the "Sales list" table
export const salesLeaders = [
  {
    id: "armin",
    user: { name: "Armin A.", avatar: "https://i.pravatar.cc/150?u=armin" },
    revenue: 209633,
    leads: { converted: 41, total: 118 },
    kpi: 0.84,
    winLoss: { rate: 31, wins: 12, losses: 29 },
  },
  {
    id: "mikasa",
    user: { name: "Mikasa A.", avatar: "https://i.pravatar.cc/150?u=mikasa" },
    revenue: 156841,
    leads: { converted: 54, total: 103 },
    kpi: 0.89,
    winLoss: { rate: 39, wins: 21, losses: 33 },
    isActive: true,
  },
];

// Data for the "Deals amount" Chart (Bar Chart)
export const referrerChartData: ReferrerData[] = [
  { name: "Behance", amount: 12500, color: "#3B82F6", icon: Globe, active: false },
  { name: "Google", amount: 21000, color: "#EA4335", icon: Chrome, active: false },
  { name: "Instagram", amount: 18000, color: "#E1306C", icon: Instagram, active: true },
  { name: "Dribbble", amount: 9500, color: "#EA4C89", icon: Dribbble, active: false },
  { name: "Twitter", amount: 7000, color: "#1DA1F2", icon: Twitter, active: false },
];

// Data for the "Sales dynamic" Chart (Area Chart)
export const salesDynamicData = [
  { name: "W1", revenue: 4000, expenses: 2400 },
  { name: "W2", revenue: 3000, expenses: 1398 },
  { name: "W3", revenue: 5000, expenses: 3800 },
  { name: "W4", revenue: 2780, expenses: 3908 },
  { name: "W5", revenue: 1890, expenses: 4800 },
  { name: "W6", revenue: 2390, expenses: 3800 },
  { name: "W7", revenue: 3490, expenses: 4300 },
  { name: "W8", revenue: 4000, expenses: 2400 },
  { name: "W9", revenue: 3000, expenses: 1398 },
  { name: "W10", revenue: 5000, expenses: 3800 },
  { name: "W11", revenue: 4500, expenses: 4100 },
];