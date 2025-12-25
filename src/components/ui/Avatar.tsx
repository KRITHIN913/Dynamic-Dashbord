"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg" | "xl";
  bordered?: boolean; // Useful for the stacked avatars (white border)
}

const sizeClasses = {
  sm: "h-8 w-8 text-[10px]",    // Table rows
  md: "h-10 w-10 text-xs",      // Topbar / Cards
  lg: "h-12 w-12 text-sm",      // Profile headers
  xl: "h-16 w-16 text-base",
};

export default function Avatar({
  src,
  alt = "Avatar",
  fallback = "?",
  size = "md",
  bordered = false,
  className,
  ...props
}: AvatarProps) {
  // Instead of a boolean, we track WHICH src failed. 
  // This automatically "resets" the error if the src prop changes to a new URL.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const hasValidImage = src && src !== failedSrc;

  return (
    <div
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full",
        sizeClasses[size],
        bordered && "ring-2 ring-white",
        className
      )}
      {...props}
    >
      {hasValidImage ? (
        <img
          src={src}
          alt={alt}
          className="aspect-square h-full w-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-500 font-bold uppercase tracking-wider">
          {fallback.slice(0, 2)}
        </div>
      )}
    </div>
  );
}