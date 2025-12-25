"use client";

import React from "react";
import { 
  Dribbble, 
  Instagram, 
  Chrome, 
  Layers, 
  ArrowUpRight 
} from "lucide-react";
import SalesTable , {salesData} from "./SalesTable";
import { cn } from "@/lib/utils";

// --- Types ---
interface PlatformItem {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  percentage?: number;
  value?: number;
  isActive?: boolean;
}

const platforms: PlatformItem[] = [
  { 
    id: "dribbble", 
    name: "Dribbble", 
    icon: Dribbble, 
    color: "#EA4C89", 
    isActive: false 
  },
  { 
    id: "instagram", 
    name: "Instagram", 
    icon: Instagram, 
    color: "#E1306C", 
    isActive: false 
  },
  { 
    id: "google", 
    name: "Google", 
    icon: Chrome, 
    color: "#FBBC05", 
    percentage: 14.1,
    value: 22114,
    isActive: true 
  },
  { 
    id: "other", 
    name: "Other", 
    icon: Layers, 
    color: "#64748B", 
    isActive: false 
  },
];

export default function MarketingCard({ className }: { className?: string }) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-3xl p-6 shadow-soft min-h-75 flex flex-col justify-between",
      // The complex gradient background from the design
      "bg-gradient-to-br from-white via-white to-pink-50",
      className
    )}>
      
      {/* Header Section */}
      <div className="flex justify-between items-start mb-6">
        <h3 className="text-slate-800 font-bold text-sm">Work with platforms</h3>
        
        <div className="flex gap-2">
          {/* Notification Badge */}
          <div className="bg-rose-500 text-white text-[10px] font-bold h-6 min-w-6 px-1.5 rounded-full flex items-center justify-center shadow-md shadow-rose-200">
            3
          </div>
          {/* Value Badge */}
          <div className="bg-rose-500 text-white text-[10px] font-bold h-6 px-3 rounded-full flex items-center shadow-md shadow-rose-200">
            $156,841
          </div>
        </div>
      </div>

      {/* Platforms Grid */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {platforms.map((platform) => (
          <div 
            key={platform.id}
            className={cn(
              "flex items-start gap-3 p-2 rounded-xl transition-all duration-200 cursor-pointer",
              platform.isActive 
                ? "bg-white shadow-sm ring-1 ring-slate-100" 
                : "hover:bg-white/50"
            )}
          >
            {/* Icon Container */}
            <div className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              platform.isActive ? "bg-slate-50" : "bg-transparent"
            )}>
              <platform.icon 
                size={16} 
                color={platform.color} 
                className={platform.id === "instagram" ? "" : ""}
              />
            </div>
            
            {/* Text Content */}
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-700">{platform.name}</span>
              {platform.isActive && (
                <div className="flex flex-col mt-0.5">
                  <span className="text-[10px] text-slate-400 font-medium">
                    {platform.percentage}% <span className="text-slate-300">|</span> ${platform.value?.toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Main Stats Footer (Specific to the selected platform) */}
      <div className="mt-auto">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
              45.3% <span className="text-slate-300 text-2xl font-normal ml-1">$71,048</span>
            </h2>
          </div>
        </div>
        
        {/* Secondary Stats Row */}
        <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100/50">
           <div className="flex items-center gap-2">
             <span className="text-sm font-bold text-slate-700">28.1%</span>
             <span className="text-xs text-slate-400 font-medium">$44,072</span>
           </div>
           
           <div className="flex items-center gap-2">
             <div className="flex items-center gap-1 text-slate-800 text-sm font-bold">
               <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
               5.4%
             </div>
             <span className="text-xs text-slate-400 font-medium">$8,489</span>
           </div>
        </div>
      </div>
      
      {/* Decorative Blur blob in background */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-200/30 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}