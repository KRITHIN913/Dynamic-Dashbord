"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList,
} from "recharts";
import { 
  Dribbble, 
  Instagram, 
  Globe, 
  Chrome, 
  LucideIcon 
} from "lucide-react";

// 1. Data Interface
interface ChartData {
  name: string;
  amount: number;
  color: string;
  icon: LucideIcon;
}

const data: ChartData[] = [
  {
    name: "Dribbble",
    amount: 45000,
    color: "#EA4C89",
    icon: Dribbble,
  },
  {
    name: "Instagram",
    amount: 32000,
    color: "#E1306C",
    icon: Instagram,
  },
  {
    name: "Behance",
    amount: 28000,
    color: "#1769FF",
    icon: Globe,
  },
  {
    name: "Google",
    amount: 15000,
    color: "#FBBC05",
    icon: Chrome,
  },
];

// 2. FIXED: Label Props
// We relax the 'value' type to 'any' because Recharts can pass nulls, arrays, or objects
// depending on the chart state, which conflicts with strict 'string | number'.
interface CustomLabelProps {
  x?: string | number;
  y?: string | number;
  width?: string | number;
  height?: string | number;
  index?: number;
  value?: string | number | boolean | null; 
}

const CustomBarLabel = (props: CustomLabelProps) => {
  // Safe cast coordinates
  const x = Number(props.x ?? 0);
  const y = Number(props.y ?? 0);
  const width = Number(props.width ?? 0);
  const index = props.index;

  // Guard clause
  if (index === undefined) return null;

  const IconComponent = data[index].icon;

  return (
    <g>
      <defs>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.1" />
        </filter>
      </defs>
      
      {/* Circle Container */}
      <circle
        cx={x + width / 2}
        cy={y + 15}
        r={14}
        fill="white"
        filter="url(#shadow)"
      />
      
      {/* Icon */}
      <foreignObject
        x={x + width / 2 - 8}
        y={y + 7}
        width={16}
        height={16}
        style={{ overflow: 'visible' }}
      >
        <div className="flex items-center justify-center w-full h-full">
          <IconComponent
            size={16}
            color={data[index].color}
            strokeWidth={2.5}
          />
        </div>
      </foreignObject>
    </g>
  );
};

// 3. Custom Tooltip Props Interface
interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: ChartData;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    const dataPoint = payload[0].payload;
    
    return (
      <div className="bg-white p-3 rounded-xl shadow-xl border border-slate-100 text-xs">
        <p className="font-bold text-slate-800 mb-1">{dataPoint.name}</p>
        <div className="flex items-center gap-2">
          <span 
            className="w-2 h-2 rounded-full" 
            style={{ backgroundColor: dataPoint.color }}
          />
          <span className="font-medium text-slate-500">
            ${Number(payload[0].value).toLocaleString()}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default function PlatformBarChart() {
  return (
    <div className="w-full h-full min-h-50 flex flex-col justify-end">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 10,
            left: 10,
            bottom: 5,
          }}
          barSize={50}
        >
          <XAxis 
            dataKey="name" 
            axisLine={false} 
            tickLine={false} 
            tick={false} 
            height={10} 
          />
          <YAxis hide={true} />
          
          <Tooltip 
            cursor={{ fill: 'transparent' }} 
            content={<CustomTooltip />}
          />

          <Bar 
            dataKey="amount" 
            radius={[12, 12, 12, 12]}
            isAnimationActive={true}
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                style={{ opacity: 0.15 }}
              />
            ))}
            
            <LabelList 
              dataKey="amount" 
              content={(props: CustomLabelProps) => <CustomBarLabel {...props} />} 
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}