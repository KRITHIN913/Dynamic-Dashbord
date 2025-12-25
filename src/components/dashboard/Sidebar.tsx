"use client";

import React from "react";
import { 
  LayoutGrid,
  FileText, 
  Command,  
  Activity, 
  Settings, 
  MessageCircle, 
  ChevronDown, 
  ChevronRight, 
  Plus, 
  Star, 
  Clock, 
  Target,
  RotateCcw, 
  Link as LinkIcon,
  LucideIcon,
  Copy,
  ChevronUp
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types ---
interface NavItemProps {
  label: string;
  count?: number;
  isActive?: boolean;
  hasSubmenu?: boolean;
  isSubItem?: boolean;
}

// --- Data ---
const sharedFolders = [
  { label: "Cargo2go" },
  { label: "Cloudz3r", count: 2 },
  { label: "Idioma" },
  { label: "Syllables" },
  { label: "x-0b"},
];

const reportItems = [
  { label: "Emails received" },
  { label: "Deal duration" },
  { label: "New report", isActive: true },
  { label: "Analytics", count: 7 },
];

const reportItems1 = [
  { label: "Deals by User" },
  { label: "Deal duration" }
]

export default function Sidebar() {
  return (
    <aside className="h-screen flex sticky top-0 left-0 z-40 bg-background">
      {/* ----------------------------------------------------------------------
         PART 1: THE ICON RAIL (App Switcher)
         ---------------------------------------------------------------------- */}
      <div className="w-[70px] flex flex-col items-center py-6 border-r border-transparent h-full">
        <div className="mb-8">
          <div className="w-9 h-9 bg-black text-white rounded-full flex items-center justify-center font-bold text-lg">
            C
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full px-4">
          <RailIcon icon={Activity} />
          <RailIcon icon={LayoutGrid} isActive />
          <RailIcon icon={FileText} />
          <RailIcon icon={Command} />
          <RailIcon icon={Copy} />
        </div>

        <div className="mt-auto flex flex-col gap-4 w-full px-4">
          <div className="relative flex justify-center">
            <RailIcon icon={MessageCircle} />
            <span className="absolute top-0 right-1 w-2 h-2 bg-rose-500 border-2 border-[#F3F4F8] rounded-full" />
          </div>
          <RailIcon icon={Settings} />
        </div>
      </div>

      {/* ----------------------------------------------------------------------
         PART 2: THE CONTEXT DRAWER (Tree Navigation)
         ---------------------------------------------------------------------- */}
      <div className="w-[220px] flex flex-col py-6 px-2 h-full overflow-y-auto scrollbar-hide">
        
        {/* Workspace Dropdown */}
        <div className="flex items-center gap-2 mb-6 px-2">
          <span className="font-bold text-slate-900 text-xs">Codename.com</span>
          <ChevronDown size={12} className="text-slate-400" />
        </div>

        {/* --- Quick Links Section --- */}
        <div className="space-y-0.5 mb-2">
          <QuickLink icon={Star} label="Starred" />
          <QuickLink icon={RotateCcw} label="Recent" />
        
        </div>

        <div className="mb-2">
          <div className="flex items-center justify-between px-2 mb-1">
            <div className="flex items-center gap-2 text-slate-800 text-xs font-bold">
              <span>Sales List</span>
            </div>
          </div>
        </div>

        <div className="mb-2">
          <div className="flex items-center justify-between px-2 mb-1">
            <div className="flex items-center gap-2 text-slate-800 text-xs font-bold">
              <span>Goals</span>
            </div>
          </div>
        </div>

        <div className="mb-2">
          <div className="flex items-center justify-between px-2 mb-1">
            <div className="flex items-center gap-2 text-slate-800 text-xs font-bold">
              <span>Dashboard</span>
            </div>
            <Plus size={12} className="text-slate-400" />
          </div>

          {/* Level 1 Indentation Line */}
          <div className="ml-[10px] border-l border-slate-200 pl-3 space-y-0.5 pt-1">
        
          <div className="mt-2 mb-1">
              <div className="flex items-center justify-between pr-2 cursor-pointer py-1 hover:bg-slate-50 rounded-lg">
                 <span className="text-xs font-medium text-slate-600 pl-2">Codename</span>
              </div>
              
              {/* Level 2 Indentation Line (Nested deeper) */}
  
          </div>


            {/* Nested Sub-group: My Reports */}
            <div className="mt-2 mb-1">
              <div className="flex items-center justify-between pr-2 cursor-pointer py-1 hover:bg-slate-50 rounded-lg">
                 <span className="text-xs font-medium text-slate-600 pl-2">Shared with me</span>
                 <ChevronUp size={12} className="text-slate-400" />
              </div>
              
              {/* Level 2 Indentation Line (Nested deeper) */}
              <div className="ml-[10px] border-l border-slate-200 pl-3 mt-1 space-y-0.5">
                 {sharedFolders.map((item) => (
                    <NavItem 
                      key={item.label} 
                      label={item.label} 
                      count={item.count}
                      isSubItem
                    />
                 ))}
              </div>
            </div>
          </div>
        </div>


        {/* --------------------------------------------------------------
            TREE VIEW: Reports (Active)
        ------------------------------------------------------------------ */}



          




        <div className="mb-4">
          <div className="flex items-center justify-between px-2 mb-1">
            <div className="flex items-center gap-2 text-slate-800 text-xs font-bold">
              <span>Reports</span>
            </div>
            <Plus size={12} className="text-slate-400" />
          </div>

          {/* Level 1 Indentation Line */}
          <div className="ml-[10px] border-l border-slate-200 pl-3 space-y-0.5 pt-1">
        
          <div className="mt-2 mb-1">
              <div className="flex items-center justify-between pr-2 cursor-pointer py-1 hover:bg-slate-50 rounded-lg">
                 <span className="text-xs font-medium text-slate-600 pl-2">Share with me</span>
                 <ChevronDown size={12} className="text-slate-400" />
              </div>
              
              {/* Level 2 Indentation Line (Nested deeper) */}
              <div className="ml-[10px] border-l border-slate-200 pl-3 mt-1 space-y-0.5">
                 {reportItems1.map((item) => (
                    <NavItem 
                      key={item.label} 
                      label={item.label} 
                      isSubItem
                    />
                 ))}
              </div>
          </div>


            {/* Nested Sub-group: My Reports */}
            <div className="mt-2 mb-1">
              <div className="flex items-center justify-between pr-2 cursor-pointer py-1 hover:bg-slate-50 rounded-lg">
                 <span className="text-xs font-medium text-slate-600 pl-2">My reports</span>
                 <ChevronDown size={12} className="text-slate-400" />
              </div>
              
              {/* Level 2 Indentation Line (Nested deeper) */}
              <div className="ml-[10px] border-l border-slate-200 pl-3 mt-1 space-y-0.5">
                 {reportItems.map((item) => (
                    <NavItem 
                      key={item.label} 
                      label={item.label} 
                      isActive={item.isActive}
                      count={item.count}
                      isSubItem
                    />
                 ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-auto px-2">
          <button className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-xs font-medium transition-colors">
             <LinkIcon size={14} />
             <span>Manage folders</span>
          </button>
        </div>

      </div>
    </aside>
  );
}

// --- Sub-Components ---

function RailIcon({ icon: Icon, isActive }: { icon: LucideIcon, isActive?: boolean }) {
  return (
    <button className={cn(
      "w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 group",
      isActive
        ? "bg-rose-500 text-white shadow-lg shadow-rose-200" 
        : "text-slate-400 bg-white hover:text-slate-600 hover:shadow-sm"
    )}>
      <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
    </button>
  );
}

function QuickLink({ icon: Icon, label }: { icon: LucideIcon, label: string }) {
  return (
    <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100/50 transition-colors text-xs font-medium">
      <Icon size={14} />
      <span>{label}</span>
    </button>
  );
}

function NavGroup({ title }: { title: string }) {
  return (
    <div className="mb-1">
      <button className="flex items-center justify-between w-full px-2 py-1 text-slate-500 hover:text-slate-800 group">
        <span className="text-xs font-medium">{title}</span>
        <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>
    </div>
  );
}

function NavItem({ 
  label, 
  count, 
  isActive, 
  hasSubmenu, 
  isSubItem 
}: NavItemProps) {
  return (
    <button className={cn(
      "w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs transition-all duration-200 group relative",
      isActive 
        ? "text-rose-500 font-bold bg-rose-50/50" 
        : "text-slate-500 font-medium hover:text-slate-900",
      // We removed the padding-left here because the Parent Container now handles the visual indentation via the border/margin logic
    )}>
      {isActive && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-3 bg-rose-500 rounded-r-full" />
      )}

      <div className="flex items-center gap-2">
        <span>{label}</span>
      </div>

      <div className="flex items-center">
        {count && count > 0 && (
          <span className={cn(
            "text-[9px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center",
            isActive || count > 2 ? "bg-rose-500 text-white" : "bg-slate-200 text-slate-600"
          )}>
            {count}
          </span>
        )}
        {hasSubmenu && (
          <ChevronDown size={10} className="text-slate-400 ml-2" />
        )}
      </div>
    </button>
  );
}