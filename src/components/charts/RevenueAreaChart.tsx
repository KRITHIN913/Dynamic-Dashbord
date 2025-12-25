"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";
import { salesDynamicData } from "@/lib/data";
import { ValueType, NameType } from "recharts/types/component/DefaultTooltipContent";

// --- Types ---

interface CustomTooltipProps extends TooltipProps<ValueType, NameType> {
  active?: boolean;
  label?: string;
  payload?: Array<{
    value: number;
    name: string;
    color: string;
    payload: {
      name: string;
      revenue: number;
      expenses: number;
    };
  }>;
}

// --- Components ---

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-2xl shadow-xl border border-slate-100 min-w-[150px]">
        <p className="text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">
          Week {label}
        </p>
        
        {/* Revenue Item */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
            <span className="text-xs font-bold text-slate-700">Revenue</span>
          </div>
          <span className="text-xs font-bold text-slate-800">
            ${payload[0].value.toLocaleString()}
          </span>
        </div>

        {/* Expenses Item */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="text-xs font-medium text-slate-500">Expenses</span>
          </div>
          <span className="text-xs font-medium text-slate-500">
            ${payload[1].value.toLocaleString()}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default function RevenueAreaChart() {
  return (
    <div className="w-full h-full min-h-[250px] select-none">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={salesDynamicData}
          margin={{
            top: 10,
            right: 10,
            left: -20,
            bottom: 0,
          }}
        >
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid 
            strokeDasharray="3 3" 
            vertical={false} 
            stroke="#F1F5F9" 
          />
          
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
            dy={10}
          />
          
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
          />

          <Tooltip 
            content={<CustomTooltip />}
            cursor={{ stroke: '#F43F5E', strokeWidth: 1, strokeDasharray: '4 4' }} 
          />

          {/* Secondary Area (Expenses) */}
          <Area
            type="monotone"
            dataKey="expenses"
            stroke="#cbd5e1"
            strokeWidth={2}
            fill="transparent"
            animationDuration={1500}
          />

          {/* Primary Area (Revenue) */}
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#F43F5E"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#colorRevenue)"
            animationDuration={1500}
            activeDot={{ 
              r: 6, 
              fill: "#F43F5E", 
              stroke: "#fff", 
              strokeWidth: 3
              // removed invalid 'shadow' property
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}