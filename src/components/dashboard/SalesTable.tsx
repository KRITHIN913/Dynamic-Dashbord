"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { 
  ChevronDown, 
  Dribbble, 
  Instagram, 
  Chrome, // Using Chrome icon for Google
  Globe, 
  ArrowUpRight, 
  ChromeIcon
} from "lucide-react";
import RevenueAreaChart from "@/components/charts/RevenueAreaChart"; 

// --- Types ---
interface SalesRow {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  revenue: number;
  leads: {
    converted: number;
    total: number;
  };
  kpi: number;
  winLoss: {
    rate: number;
    wins: number;
    losses: number;
  };
  isExpanded?: boolean;
}

export const salesData: SalesRow[] = [
  {
    id: "armin",
    user: {
      name: "Armin A.",
      avatar: "https://i.pravatar.cc/150?u=armin",
    },
    revenue: 209633,
    leads: { converted: 41, total: 118 },
    kpi: 0.84,
    winLoss: { rate: 31, wins: 12, losses: 29 },
  },
  {
    id: "mikasa",
    user: {
      name: "Mikasa A.",
      avatar: "https://i.pravatar.cc/150?u=mikasa",
    },
    revenue: 156841,
    leads: { converted: 54, total: 103 },
    kpi: 0.89,
    winLoss: { rate: 39, wins: 21, losses: 33 },
    isExpanded: true, 
  },
  {
    id: "erin",
    user: {
      name: "Erin Y.",
      avatar: "https://i.pravatar.cc/150?u=erin",
    },
    revenue: 117115,
    leads: { converted: 22, total: 84 },
    kpi: 0.79,
    winLoss: { rate: 32, wins: 7, losses: 15 },
    isExpanded: false,
  },
];

// --- Sub-Components ---

const CountBadge = ({ value }: { value: number }) => (
  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-[10px] font-bold">
    {value}
  </span>
);

const Chip = ({ label, icon, active }: { label: string, icon: string, active?: boolean }) => (
  <button className={cn(
    "flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition-colors border shadow-sm",
    active 
      ? "bg-white border-slate-100 text-slate-800" 
      : "bg-white border-transparent text-slate-500 hover:bg-slate-50"
  )}>
    <span className="text-xs">{label}</span>
    <span className="text-sm">{icon}</span>
  </button>
);

export default function SalesTable({ className }: { className?: string }) {
  return (
    <div className={cn("w-full bg-white rounded-3xl p-6 shadow-soft", className)}>
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 mb-2 px-4">
        <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wide pl-1">Sales</div>
        <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide text-right">Revenue</div>
        <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide text-center">Leads</div>
        <div className="col-span-2 text-xs font-semibold text-slate-400 uppercase tracking-wide text-center">KPI</div>
        <div className="col-span-3 text-xs font-semibold text-slate-400 uppercase tracking-wide">W/L</div>
      </div>

      {/* Table Rows */}
      <div className="space-y-3">
        {salesData.map((row) => {
          const isExpanded = row.id === "mikasa"; 

          return (
            <div
              key={row.id}
              className={cn(
                "group rounded-3xl transition-all duration-300 border border-transparent overflow-hidden",
                isExpanded 
                  ? "bg-gradient-to-b from-rose-50/50 to-white shadow-md ring-1 ring-rose-100" 
                  : "hover:bg-slate-50 hover:border-slate-100"
              )}
            >
              {/* --- MAIN ROW INFO --- */}
              <div className="grid grid-cols-12 gap-4 items-center p-4 cursor-pointer">
                {/* 1. Sales / User Profile */}
                <div className="col-span-3 flex items-center gap-3">
                  <img
                    src={row.user.avatar}
                    alt={row.user.name}
                    className="w-8 h-8 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                  <span className="text-sm font-bold text-slate-700 truncate">
                    {row.user.name}
                  </span>
                </div>

                {/* 2. Revenue */}
                <div className="col-span-2 text-right">
                  <span className="text-sm font-bold text-slate-800">
                    ${row.revenue.toLocaleString()}
                  </span>
                </div>

                {/* 3. Leads */}
                <div className="col-span-2 flex items-center justify-center gap-2">
                  <CountBadge value={row.leads.converted} />
                  <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                    {row.leads.total}
                  </span>
                </div>

                {/* 4. KPI */}
                <div className="col-span-2 text-center">
                  <span className="text-sm font-bold text-slate-600">
                    {row.kpi.toFixed(2)}
                  </span>
                </div>

                {/* 5. W/L & Expand Button */}
                <div className="col-span-3 flex items-center justify-between pl-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 w-8">
                      {row.winLoss.rate}%
                    </span>
                    <CountBadge value={row.winLoss.wins} />
                    <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                      {row.winLoss.losses}
                    </span>
                  </div>

                  <div className={cn(
                    "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ml-2",
                    isExpanded 
                      ? "bg-rose-500 text-white shadow-lg shadow-rose-200 rotate-180" 
                      : "text-slate-300 group-hover:text-slate-500"
                  )}>
                     <ChevronDown size={14} />
                  </div>
                </div>
              </div>

              {/* --- EXPANDED CONTENT SECTION --- */}
              {isExpanded && (
                <div className="px-6 pb-8 pt-0 animate-in fade-in slide-in-from-top-2 duration-300">
                  
                  {/* 1. Chips Row */}
                  <div className="flex flex-wrap gap-3 mb-2 pl-2 text-xs">
                    <Chip label="Top sales" icon="💪" active />
                    <Chip label="Sales streak" icon="🔥" />
                    <Chip label="Top review" icon="👍" />
                  </div>

                  {/* 2. Work with Platforms Section */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-4">
                        <h4 className="text-sm font-bold text-slate-700">Work with platforms</h4>
                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-1 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                                <ArrowUpRight size={10} /> 3
                            </span>
                            <span className="bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                                $156,841
                            </span>
                        </div>
                    </div>

                    {/* Platform Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        {/* LEFT: Dribbble Big Card */}
                        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden flex flex-col justify-between min-h-[160px]">
                            {/* Decorative Stripes Background (CSS optional, keeping clean for now) */}
                            <div className="absolute top-0 right-0 w-32 h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-50 to-transparent opacity-50 -mr-10"></div>
                            
                            <div className="flex items-center gap-2 relative z-10">
                                <Dribbble className="text-pink-500" size={20} />
                                <span className="font-bold text-slate-800 text-sm">Dribbble</span>
                            </div>
                            
                            <div className="relative z-10">
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-slate-800">45.3%</span>
                                    <span className="text-xl font-medium text-slate-300">$71,048</span>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Stacked Small Cards */}
                        <div className="flex flex-col gap-3">
                            
                            {/* Instagram */}


                            {/* Google & Other Row */}
                            < div className="grid grid-cols-2 gap-3">
                                {/* Google */}
                                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Instagram className=" w-5 h-5 rounded-full bg-linear-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center text-white" size={16} />
                                        <span className="text-xs font-bold text-slate-800">Instagram</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-slate-800">28.1%</span>
                                        <span className="text-[10px] text-slate-400">$44,072</span>
                                    </div>
                                </div>


                                {/* Other */}
                                <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <ChromeIcon className="text-slate-400" size={16} />
                                        <span className="text-xs font-bold text-slate-800">Google</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-xs font-bold text-slate-800">14.1%</span>
                                        <span className="text-[10px] text-slate-400">$22,114</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="text-slate-400">
                                        <Globe size={16} />
                                    </div>
                                    <div>
                                        <span className="block text-xs font-bold text-slate-800">Other</span>
                                        <div className="flex items-baseline gap-1">
                                            <span className="text-xs font-bold text-slate-800">7.1%</span>
                                            <span className="text-[10px] text-slate-400">$11,135</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                  </div>

                  {/* 3. Chart Section */}
                  <div className="bg-white/50 rounded-2xl border border-white/60 p-4 shadow-sm backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-bold text-slate-700">Sales dynamic</h4>
                      <ArrowUpRight size={14} className="text-slate-400" />
                    </div>
                    
                    <div className="h-[180px] w-full">
                       <RevenueAreaChart />
                    </div>
                  </div>

                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}