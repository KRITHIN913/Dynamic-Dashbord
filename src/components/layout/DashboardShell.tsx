"use client";

import React from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import Topbar from "@/components/dashboard/Topbar";
import { cn } from "@/lib/utils";

interface DashboardShellProps {
  children: React.ReactNode;
  className?: string;
}

export default function DashboardShell({ children, className }: DashboardShellProps) {
  return (
    <div className="flex h-screen w-full bg-background overflow-hidden font-sans text-slate-900">
      
      {/* 1. Fixed Sidebar 
        The sidebar handles its own internal scrolling and layout.
        It sits on the left side of the flex container.
      */}
      <Sidebar />

      {/* 2. Main Content Area 
        This takes up the remaining width. It is a flex column.
      */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#F3F4F8] relative">
        
        {/* Sticky Topbar 
          Placed inside the main area so it aligns right of the sidebar.
        */}
        <Topbar />

        {/* Scrollable Canvas
          This is where the actual page content lives. 
          We use 'flex-1' and 'overflow-y-auto' to ensure ONLY this part scrolls.
        */}
        <div 
          className={cn(
            "flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth custom-scrollbar",
            className
          )}
        >
          <div className="mx-auto max-w-7xl h-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}