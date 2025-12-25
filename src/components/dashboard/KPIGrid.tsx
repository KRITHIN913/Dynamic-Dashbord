"use client";

import React from "react";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  MoreHorizontal, 
  Star, 
  ChevronRight, 
  TrendingUp 
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types ---
type Trend = "up" | "down" | "neutral";

interface KPICardProps {
  className?: string;
}

// --- Sub-Components ---

/**
 * 1. The Main Revenue Card (Largest)
 */
const RevenueCard = ({ className }: KPICardProps) => {
  return (
    <div className={cn("bg-white rounded-3xl p-6 shadow-soft flex flex-col justify-between relative overflow-hidden group", className)}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-slate-500 font-medium text-sm mb-1">Revenue</h3>
          <div className="flex items-baseline gap-3">
            <h2 className="text-4xl font-bold text-slate-900 tracking-tight">
              $528,976.82
            </h2>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                <ArrowUpRight size={12} strokeWidth={3} />
                7.9%
              </span>
              <span className="bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                $27,335.09
              </span>
            </div>
          </div>
          <p className="text-slate-400 text-xs mt-2 font-medium">
            vs prev. $501,641.73 <span className="ml-2 text-slate-300">Jun 1 - Aug 31, 2023</span>
          </p>
        </div>
        <button className="text-slate-300 hover:text-slate-600 transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Avatars Section */}
      <div className="flex items-center justify-between mt-auto">
        <div className="flex -space-x-3">
          {[
            "https://i.pravatar.cc/150?u=1",
            "https://i.pravatar.cc/150?u=2",
            "https://i.pravatar.cc/150?u=3",
            "https://i.pravatar.cc/150?u=4"
          ].map((src, i) => (
            <img 
              key={i} 
              src={src} 
              alt="User" 
              className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" 
            />
          ))}
        </div>
        
        {/* Progress Bars (Decorative) */}
        <div className="flex gap-4 w-1/2">
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs text-slate-500 font-medium">
              <span>$209,633</span>
              <span>39.63%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-slate-800 w-[40%] rounded-full" />
            </div>
          </div>
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs text-slate-500 font-medium">
              <span>$156,841</span>
              <span>29.65%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-blue-500 w-[30%] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 2. Top Sales Card
 */
const TopSalesCard = ({ className }: KPICardProps) => {
  return (
    <div className={cn("bg-white rounded-3xl p-5 shadow-soft flex flex-col justify-between hover:shadow-lg transition-all duration-300", className)}>
      <div className="flex justify-between items-start">
        <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Top sales</span>
      </div>
      <div>
        <h3 className="text-3xl font-bold text-slate-900 mt-2">72</h3>
        <div className="mt-4 bg-slate-50 rounded-2xl p-2 flex items-center justify-between group cursor-pointer hover:bg-slate-100 transition-colors">
          <div className="flex items-center gap-2">
            <img src="https://i.pravatar.cc/150?u=Mikasa" alt="Mikasa" className="w-8 h-8 rounded-full" />
            <span className="text-sm font-bold text-slate-700">Mikasa</span>
          </div>
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-sm">
            <ChevronRight size={14} className="text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3. Best Deal Card (Dark Mode Theme)
 */
const BestDealCard = ({ className }: KPICardProps) => {
  return (
    <div className={cn("bg-slate-950 rounded-3xl p-5 shadow-soft flex flex-col justify-between text-white relative overflow-hidden", className)}>
      {/* Background Gradient decoration */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -mr-10 -mt-10" />
      
      <div className="flex justify-between items-start relative z-10">
        <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Best deal</span>
        <Star size={16} className="text-yellow-500 fill-yellow-500" />
      </div>
      
      <div className="relative z-10">
        <h3 className="text-3xl font-bold mt-2">$42,300</h3>
        <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-2xl p-2 flex items-center justify-between border border-white/5 group cursor-pointer hover:bg-white/20 transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-xs font-bold">R</div>
            <span className="text-sm font-bold text-slate-100">Rolf Inc.</span>
          </div>
          <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
            <ChevronRight size={14} className="text-slate-300" />
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 4. Mini Stat Card (Reusable)
 */
const MiniStat = ({ label, value, trend, trendValue }: { label: string, value: string, trend: Trend, trendValue: string }) => {
  return (
    <div className="bg-white rounded-3xl p-4 shadow-soft flex flex-col justify-center items-center h-full min-h-25">
      <span className="text-slate-400 text-xs font-semibold mb-1">{label}</span>
      <span className="text-xl font-bold text-slate-800">{value}</span>
      <div className={cn(
        "flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full mt-1",
        trend === "up" ? "bg-green-100 text-green-600" : 
        trend === "down" ? "bg-red-50 text-red-500" : "bg-slate-100 text-slate-500"
      )}>
        {trend === "up" ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
        {trendValue}
      </div>
    </div>
  );
};

// --- Main Layout ---

export default function KPIGrid() {
  return (
    <div className="w-full grid grid-cols-12 gap-6">
      
      {/* 1. Revenue: Large Card (Span 5 on XL, Span 12 on Mobile) */}
      <RevenueCard className="col-span-12 lg:col-span-12 xl:col-span-5 min-h-55" />
      
      {/* 2. Middle Column: Top Sales & Best Deal (Span 4 on XL) */}
      <div className="col-span-12 md:col-span-6 xl:col-span-4 grid grid-cols-2 gap-6">
        <TopSalesCard className="col-span-1 h-full min-h-55" />
        <BestDealCard className="col-span-1 h-full min-h-55" />
      </div>
      
      {/* 3. Right Column: Mini Stats (Span 3 on XL) */}
      {/* These stack horizontally on mobile/tablet but might need to adjust based on height */}
      <div className="col-span-12 md:col-span-6 xl:col-span-3 grid grid-cols-3 xl:grid-cols-3 gap-4 h-full">
        <MiniStat 
          label="Deals" 
          value="256" 
          trend="down" 
          trendValue="5" 
        />
        <MiniStat 
          label="Value" 
          value="528k" 
          trend="up" 
          trendValue="7.9%" 
        />
        <MiniStat 
          label="Win rate" 
          value="44%" 
          trend="up" 
          trendValue="1.2%" 
        />
      </div>

    </div>
  );
}