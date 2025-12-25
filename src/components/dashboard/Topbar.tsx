"use client";

import React from "react";
import { Search, Menu, Plus, Bell } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-30 w-full flex items-center justify-between px-8 py-5 bg-[#F3F4F8]/80 backdrop-blur-sm transition-all duration-200">
      
      {/* 1. Global Search Bar */}
      {/* Centered relative to the available space, but aligned slightly left in the flex container */}
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors duration-300">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Try searching 'insights'"
            className={cn(
              "w-full h-12 pl-12 pr-4 rounded-full bg-white border-none outline-none text-sm font-medium text-slate-700 placeholder:text-slate-400",
              "shadow-sm transition-all duration-300",
              "focus:shadow-[0_8px_30px_rgb(0,0,0,0.06)] focus:ring-1 focus:ring-slate-100"
            )}
          />
          {/* Optional Shortcut Hint */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 pointer-events-none">
            <kbd className="h-5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-400 flex items-center">
              ⌘ K
            </kbd>
          </div>
        </div>
      </div>

      {/* 2. Right Actions Rail */}
      <div className="flex items-center gap-4 ml-6">
        
        {/* Menu / Settings Trigger */}
        <button className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-slate-500 shadow-sm hover:text-slate-800 hover:shadow-md transition-all">
          <Menu size={20} />
        </button>

        {/* User Profile / Gradient Avatar */}
        {/* Using a gradient div to match the 'sunset' avatar in the design */}
        <button className="relative w-10 h-10 rounded-full overflow-hidden shadow-sm ring-2 ring-white hover:ring-rose-100 transition-all group">
           <div className="absolute inset-0 bg-gradient-to-tr from-orange-400 via-rose-400 to-indigo-500" />
           {/* Online Status Dot */}
           <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full z-10" />
        </button>

        {/* Primary Action Button (The Red Plus) */}
        <button className={cn(
          "w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-200",
          "hover:bg-rose-600 hover:scale-105 hover:shadow-rose-300",
          "active:scale-95 transition-all duration-200"
        )}>
          <Plus size={22} strokeWidth={2.5} />
        </button>
      </div>
    </header>
  );
}