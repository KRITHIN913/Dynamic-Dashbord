"use client";

import React from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps extends React.InputHTMLAttributes<HTMLInputElement> {
  showShortcut?: boolean;
}

const SearchBar = React.forwardRef<HTMLInputElement, SearchBarProps>(
  ({ className, showShortcut = true, ...props }, ref) => {
    return (
      <div className={cn("relative group w-full max-w-xl", className)}>
        {/* Search Icon (Absolute Left) */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors duration-300 pointer-events-none">
          <Search size={18} />
        </div>

        {/* The Input Field */}
        <input
          ref={ref}
          type="text"
          placeholder="Try searching 'insights'"
          className={cn(
            "w-full h-12 pl-12 pr-12 rounded-full bg-white border-none outline-none",
            "text-sm font-medium text-slate-700 placeholder:text-slate-400",
            "shadow-sm transition-all duration-300 ease-out",
            // Focus States: deeper shadow + subtle ring
            "focus:shadow-[0_8px_30px_rgb(0,0,0,0.06)] focus:ring-1 focus:ring-slate-100",
            className
          )}
          {...props}
        />

        {/* Keyboard Shortcut Hint (Absolute Right) */}
        {showShortcut && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-1 pointer-events-none select-none">
            <kbd className="h-5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-400 flex items-center justify-center min-w-[20px]">
              ⌘
            </kbd>
            <kbd className="h-5 px-1.5 bg-slate-50 border border-slate-200 rounded text-[10px] font-bold text-slate-400 flex items-center justify-center min-w-[20px]">
              K
            </kbd>
          </div>
        )}
      </div>
    );
  }
);

SearchBar.displayName = "SearchBar";

export default SearchBar;