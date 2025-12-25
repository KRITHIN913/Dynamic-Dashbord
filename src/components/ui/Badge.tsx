"use client";

import React from "react";
import { cn } from "@/lib/utils";

// --- Types ---
type BadgeVariant = "default" | "trend" | "notification" | "outline" | "pill";
type BadgeColor = "slate" | "rose" | "green" | "blue" | "orange";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  color?: BadgeColor;
  size?: "sm" | "md";
}

// --- Style Maps ---

const variantStyles: Record<BadgeVariant, string> = {
  default: "rounded-lg font-medium",
  trend: "rounded-full font-bold flex items-center gap-1",
  notification: "rounded-full flex items-center justify-center font-bold aspect-square leading-none",
  outline: "rounded-xl border font-bold bg-transparent",
  pill: "rounded-full font-semibold",
};

const colorStyles: Record<BadgeColor, string> = {
  slate: "bg-slate-100 text-slate-600 border-slate-200",
  rose: "bg-rose-500 text-white border-rose-500", // The primary accent color in the design
  green: "bg-emerald-100 text-emerald-600 border-emerald-200",
  blue: "bg-blue-500 text-white border-blue-500",
  orange: "bg-orange-500 text-white border-orange-500",
};

const sizeStyles = {
  sm: "text-[10px] px-1.5 py-0.5",
  md: "text-xs px-2.5 py-0.5",
};

export default function Badge({
  className,
  variant = "default",
  color = "slate",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center transition-colors",
        variantStyles[variant],
        colorStyles[color],
        sizeStyles[size],
        // Special override for notification size to ensure it's circular
        variant === "notification" && "h-5 min-w-[20px] px-0",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}