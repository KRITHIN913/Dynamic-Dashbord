"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { 
  Plus, 
  ChevronDown, 
  Download, 
  Share2, 
  ToggleRight as ToggleEvent, 
  Star,
  ChevronRight,
  Key as Credential
} from "lucide-react";

// --- Components ---
// Assuming these paths match your project structure
import { Card, CardContent } from "@/components/ui/Card";
import ReferrerChart from "@/components/charts/ReferrerChart";
import SalesTable, { salesData } from "@/components/dashboard/SalesTable";
import PlatformValue from "@/components/charts/PlatformValue";
import HorizontalChart from "@/components/charts/HorizontalChart";

// --- Animation Variants ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { 
      type: "spring", 
      stiffness: 100 
    },
  },
};

export default function DashboardPage() {
  const timeframe = "Sep 1 - Nov 30, 2023";

  // Data for the horizontal breakdown bar
  const breakdownData = [
    { 
      name: "Armin A.", 
      amount: "$209,633", 
      percent: "39.63%", 
      avatar: salesData?.[0]?.user.avatar || "https://i.pravatar.cc/150?u=a042581f4e29026024d" 
    },
    { 
      name: "Mikasa A.", 
      amount: "$156,841", 
      percent: "29.65%", 
      avatar: salesData?.[1]?.user.avatar || "https://i.pravatar.cc/150?u=a042581f4e29026704d" 
    },
    { 
      name: "Eren Y.", 
      amount: "$117,115", 
      percent: "22.14%", 
      avatar: salesData?.[2]?.user.avatar || "https://i.pravatar.cc/150?u=a04258114e29026302d" 
    },
    { 
      name: "Club", 
      amount: "$45,386", 
      percent: "8.58%", 
      icon: "C" 
    },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={containerVariants}>
      
      {/* =================================================================================
          SECTION 1: TOP CARD Wrapper
          ================================================================================= */}
      <Card className="mb-6 shadow-sm border border-gray-200">
        <CardContent className="p-8">
          
          {/* --- Header Section (Avatars & Actions) --- */}
          <motion.div className="mb-12" variants={itemVariants}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              
              {/* Left Actions & Avatars */}
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-50 transition border border-gray-200 shadow-sm">
                  <Plus size={20} className="text-gray-600" />
                </button>

                <div className="flex items-center space-x-3">
                  {salesData && salesData.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="inline-flex items-center border border-gray-200 space-x-2 px-3 py-1 rounded-full text-sm font-semibold text-gray-800 shadow-sm">
                          <img src={item.user.avatar} alt={item.user.name} className="w-6 h-6 rounded-full object-cover" />
                          <span className="text-sm font-bold text-slate-700 truncate">{item.user.name}</span>
                      </div>
                  ))}
                  <div className="inline-flex items-center border border-gray-200 space-x-2 px-3 py-1 rounded-full text-sm font-semibold bg-black text-white shadow-sm">
                    <span>C</span>
                  </div>
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-50 transition border border-gray-200 shadow-sm">
                  <Download size={20} className="text-gray-600" />
                </button>
                <button className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-50 transition border border-gray-200 shadow-sm">
                  <Share2 size={20} className="text-gray-600" />
                </button>
                <button className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-gray-50 transition border border-gray-200 shadow-sm">
                  <Credential size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* --- Title & Filters --- */}
          <motion.div className="mb-8" variants={itemVariants}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h1 className="text-4xl font-bold text-gray-300">New report</h1>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-1.5 bg-white text-gray-700 rounded-full hover:bg-gray-50 transition border border-gray-200 shadow-sm font-semibold text-sm">
                  <ToggleEvent size={16} />
                  <span>Timeframe</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition border border-gray-200 shadow-sm text-sm font-medium">
                  <span>{timeframe}</span>
                  <ChevronDown size={16} className="text-gray-500" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* --- MAIN GRID STATS ROW --- */}
          {/* This grid forces all 6 items (Revenue + 5 cards) into ONE line on XL screens */}
          <motion.div 
            variants={itemVariants} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-12 gap-2 items-stretch mb-8"
          >
            
            {/* 1. Revenue Text Section */}
            <div className="flex flex-col col-span-5 justify-center h-full min-w-[200px]">
              <h2 className="text-black font-medium text-2xl mb-1">Revenue</h2>
              
              <div className="flex items-center gap-1 ">
                <span className="text-4xl font-extrabold tracking-tight text-gray-900">$528,976</span>
                <span className="text-4xl text-gray-300 font-bold">.82</span>
  
                <span className="bg-[#D41C5C] text-white text-xs font-bold px-2 py-0.5 rounded-full flex items-center">
                  ↑ 7.9%
                </span>
                <span className="bg-[#D41C5C] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  $27,335.09
                </span>
              </div>
              
              <p className="text-xs text-gray-400 mt-2 font-medium flex items-center gap-1">
                vs prev. $501,641.73 Jun 1 - Aug 31, 2023
                <ChevronDown size={12} className="cursor-pointer" />
              </p>
            </div>

            {/* 2. Card: Top Sales */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col col-span-2 justify-between min-h-[160px] hover:shadow-md transition-shadow">
              <div className="text-gray-400 text-sm font-medium">Top sales</div>
              
              <div>
                <div className="text-3xl font-bold text-gray-900">72</div>
                
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-200">
                    <img 
                      src="https://i.pravatar.cc/150?u=a042581f4e29026704d" 
                      alt="Mikasa"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">Mikasa</span>
                  <button className="ml-auto text-gray-300 hover:text-gray-500">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Card: Best Deal (Black) */}
            <div className="bg-black text-white p-5 rounded-2xl shadow-lg flex flex-col col-span-2 justify-between min-h-40 relative group cursor-pointer">
              <div className="flex justify-between items-start">
                <span className="text-gray-400 text-sm font-medium">Best deal</span>
                <span className="text-gray-600 group-hover:text-yellow-400 transition-colors">
                  <Star size={16} />
                </span>
              </div>
              
              <div>
                <div className="text-2xl xl:text-3xl font-bold">$42,300</div>
                
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm text-gray-400 font-medium">Rolf Inc.</span>
                  <button className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold hover:bg-gray-200 transition-colors">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            {/* 4. Card: Deals */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col col-span-1 justify-between min-h-40 hover:shadow-md transition-shadow">
              <div className="text-gray-400 text-sm font-medium">Deals</div>
              
              <div>
                <div className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-full w-fit">
                  256
                </div>
                <div className="text-xs font-bold text-gray-900 mt-4 flex items-center gap-1">
                  ↓ 5
                </div>
              </div>
            </div>

            {/* 5. Card: Value (Highlighted) */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-[#D41C5C]/20 flex flex-col col-span-1 justify-between min-h-40 hover:shadow-md transition-shadow">
              <div className="text-gray-400 text-sm font-medium">Value</div>
              
              <div>
                <div className="bg-[#D41C5C] text-white text-xs font-bold px-2.5 py-1 rounded-full w-fit">
                  528k
                </div>
                <div className="text-xs font-bold text-gray-900 mt-4 flex items-center gap-1">
                  ↑ 7.9%
                </div>
              </div>
            </div>

            {/* 6. Card: Win Rate */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex flex-col col-span-1 justify-between min-h-40 hover:shadow-md transition-shadow">
              <div className="text-gray-400 text-sm font-medium">Win </div>
              
              <div>
                <div className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-full w-fit">
                  44%
                </div>
                <div className="text-xs font-bold text-gray-900 mt-4 flex items-center gap-1">
                  ↑ 1.2%
                </div>
              </div>
            </div>

          </motion.div>

          {/* --- Horizontal Breakdown Bar --- */}
          <motion.div variants={itemVariants} className="mt-8 mb-4">
             <div className="bg-[#F9FAFB] rounded-2xl p-2 pl-6 pr-2 flex flex-col xl:flex-row items-center justify-between gap-6 border border-gray-100 shadow-sm h-auto xl:h-16">
               
               {/* User List */}
               <div className="flex flex-1 items-center justify-between w-full xl:w-auto overflow-x-auto gap-4 scrollbar-hide">
                  {breakdownData.map((item, index) => (
                     <div key={index} className="flex items-center gap-3 min-w-[140px]">
                        {/* Avatar/Icon */}
                        {item.icon ? (
                           <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center font-bold text-xs border-2 border-white shadow-sm shrink-0">
                              {item.icon}
                           </div>
                        ) : (
                           <img src={item.avatar} alt={item.name} className="w-8 h-8 rounded-full border-2 border-white shadow-sm object-cover shrink-0" />
                        )}
                        
                        {/* Text Info */}
                        <div className="flex items-baseline gap-2 whitespace-nowrap">
                           <span className="text-sm font-bold text-gray-800">{item.amount}</span>
                           <span className="text-xs font-medium text-gray-400">{item.percent}</span>
                        </div>
                     </div>
                  ))}
               </div>

               {/* Details Button */}
               <button className="hidden xl:flex bg-black text-white text-xs font-bold px-6 py-3 rounded-xl hover:bg-gray-800 transition shadow-md items-center justify-center shrink-0">
                  Details
               </button>
             </div>
          </motion.div>

          {/* =================================================================================
              SECTION 2: BOTTOM CHARTS GRID
              ================================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-2 gap-6 mt-6">
            {/* Horizontal List Chart */}
            <Card className="lg:col-span-3 lg:row-span-1 border-gray-200 shadow-sm bg-white overflow-hidden">
                <HorizontalChart />
            </Card>

            {/* Referrer Bar Chart */}
            <Card className="lg:col-span-3 lg:row-span-1 border-gray-200 shadow-sm bg-white overflow-hidden">
                 <ReferrerChart />
            </Card>

            {/* Main Sales Table (Large Center Block) */}
            <Card className="lg:col-span-6 lg:row-span-2 border-gray-200 shadow-sm bg-white overflow-hidden">
                 <SalesTable />
            </Card>
            
            {/* Platform Value Chart (Bottom Left) */}
            <Card className="lg:col-span-6 lg:row-span-1 border-gray-200 shadow-sm bg-white overflow-hidden">
                 <PlatformValue />
            </Card>
          </div>

        </CardContent>
      </Card>
    </motion.div>
  );
}