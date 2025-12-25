import React from 'react';
import { ChevronDown } from 'lucide-react';

// --- Internal Icons & Avatars ---

const DribbbleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#EA4C89" strokeWidth="2" />
    <path d="M12 2C13.5 5 14.5 8 14.5 12C14.5 16 13.5 19 12 22" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
    <path d="M2.5 10C5.5 11 9 11.5 12 11.5C15 11.5 18.5 11 21.5 10" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Placeholder avatars for the bottom of the chart
const avatars = [
  "https://i.pravatar.cc/150?u=a042581f4e29026024d",
  "https://i.pravatar.cc/150?u=a042581f4e29026704d",
  "https://i.pravatar.cc/150?u=a04258114e29026302d",
];

const PlatformValue = () => {
  return (
    <div className="bg-[#F3F4F6] p-6 rounded-[40px] w-full font-sans shadow-sm">
      
      {/* --- Header --- */}
      <div className="flex justify-between items-start mb-6 px-1">
        <div className="flex items-center gap-3">
          <div className="bg-white p-2 rounded-full shadow-sm">
            <DribbbleIcon />
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-medium">Platform value</h3>
            <div className="flex items-center gap-1 cursor-pointer">
              <span className="text-gray-900 font-bold text-lg">Dribbble</span>
              <ChevronDown className="w-5 h-5 text-gray-400 mt-1" />
            </div>
          </div>
        </div>

        {/* Toggle Controls */}
        <div className="bg-white p-1.5 rounded-2xl flex items-center shadow-sm">
          <button className="bg-black text-white px-5 py-2 rounded-xl text-sm font-medium shadow-md">
            Revenue
          </button>
          <button className="text-gray-500 px-5 py-2 text-sm font-medium hover:text-gray-900 transition-colors">
            Leads
          </button>
          <button className="text-gray-500 px-5 py-2 text-sm font-medium hover:text-gray-900 transition-colors">
            W/L
          </button>
        </div>
      </div>

      {/* --- Main Content Grid --- */}
      <div className="flex gap-6 h-80">
        
        {/* --- Left Panel (Pink) --- */}
        <div className="w-200 bg-[#D41C5C] rounded-[32px] p-3 text-white flex flex-row relative overflow-hidden shadow-lg shadow-pink-900/10">
          {/* Vertical Text */}
          <div className="h-full flex items-center justify-center w-8 border-r border-white/10 mr-4">
             <span className="transform -rotate-180 text-white/60 text-sm font-medium whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
               Average monthly
             </span>
          </div>

          {/* Stats Column */}
          <div className="flex flex-col justify-center gap-6 py-2">
            <div>
              <p className="text-white/60 text-xs mb-1">Revenue</p>
              <p className="text-xl font-bold tracking-tight">$18,552</p>
            </div>
            
            <div>
              <p className="text-white/60 text-xs mb-1">Leads</p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-bold">373</p>
                <p className="text-white/40 text-xs font-medium">97/276</p>
              </div>
            </div>

            <div>
              <p className="text-white/60 text-xs mb-1">Win/lose</p>
              <div className="flex items-baseline gap-2">
                <p className="text-xl font-bold">16%</p>
                <p className="text-white/40 text-xs font-medium">51/318</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Right Panel (Chart) --- */}
        <div className="w-2/3 bg-white rounded-[32px]  relative flex flex-col justify-between shadow-sm">
            
            {/* Grid Lines (Background) */}
            <div className="absolute inset-x-6 top-10 bottom-12 flex flex-col justify-between pointer-events-none z-0">
               {[1, 2, 3, 4].map((_, i) => (
                 <div key={i} className="w-full h-[1px] bg-gray-100 border-t border-dashed border-gray-200"></div>
               ))}
            </div>

            {/* Y-Axis Labels (Right Side) */}
            <div className="absolute right-6 top-8 bottom-12 flex flex-col justify-between text-xs text-gray-300 font-medium text-right z-10 h-[calc(100%-4rem)]">
               <span>$14,500</span>
               <span>$11,000</span>
               <span>$7,500</span>
               <span>$4,000</span>
            </div>

            {/* Bars Container */}
            <div className="flex justify-between items-end h-full px-4 pr-16 pt-12 pb-2 relative z-10">
              
              {/* Group 1: Sep */}
              <div className="flex flex-col items-center gap-3 w-1/3">
                 <div className="flex items-end gap-1 h-full w-full justify-center relative">
                    {/* Tag */}
                    <div className="absolute -top-6 left-0 bg-[#D41C5C] text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm z-20">
                      $6,901
                    </div>
                    {/* Bar 1 (Striped) */}
                    <div className="w-8 rounded-t-lg h-[45%] relative overflow-hidden bg-gray-100">
                        <div className="absolute inset-0 opacity-100" style={{ backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 4px, #D1D5DB 4px, #D1D5DB 5px)' }}></div>
                    </div>
                    {/* Bar 2 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[30%]"></div>
                    {/* Bar 3 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[15%]"></div>
                 </div>
                 {/* Footer / Avatars */}
                 <div className="flex flex-col items-center gap-1">
                    <div className="flex -space-x-2">
                        {avatars.map((src, i) => (
                           <img key={i} src={src} alt="user" className="w-5 h-5 rounded-full border border-white" />
                        ))}
                    </div>
                    <span className="text-gray-400 text-xs font-medium">Sep</span>
                 </div>
              </div>

              {/* Group 2: Oct */}
              <div className="flex flex-col items-center gap-3 w-1/3">
                 <div className="flex items-end gap-1 h-full w-full justify-center relative">
                    {/* Tag */}
                    <div className="absolute -top-10 bg-[#D41C5C] text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm z-20">
                      $11,035
                    </div>
                    {/* Bar 1 (Striped) */}
                    <div className="w-8 rounded-t-lg h-[75%] relative overflow-hidden bg-gray-100">
                        <div className="absolute inset-0 opacity-100" style={{ backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 4px, #D1D5DB 4px, #D1D5DB 5px)' }}></div>
                    </div>
                    {/* Bar 2 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[55%]"></div>
                    {/* Bar 3 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[35%]"></div>
                 </div>
                 <div className="flex flex-col items-center gap-1">
                    <div className="flex -space-x-2">
                        {avatars.map((src, i) => (
                           <img key={i} src={src} alt="user" className="w-5 h-5 rounded-full border border-white" />
                        ))}
                    </div>
                    <span className="text-gray-400 text-xs font-medium">Oct</span>
                 </div>
              </div>

              {/* Group 3: Nov */}
              <div className="flex flex-col items-center gap-3 w-1/3">
                 <div className="flex items-end gap-1 h-full w-full justify-center relative">
                    {/* Tag */}
                    <div className="absolute -top-6 bg-[#D41C5C] text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm z-20">
                      $9,288
                    </div>
                    {/* Bar 1 (Striped) */}
                    <div className="w-8 rounded-t-lg h-[60%] relative overflow-hidden bg-gray-100">
                        <div className="absolute inset-0 opacity-100" style={{ backgroundImage: 'repeating-linear-gradient(-45deg, transparent, transparent 4px, #D1D5DB 4px, #D1D5DB 5px)' }}></div>
                    </div>
                    {/* Bar 2 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[40%]"></div>
                    {/* Bar 3 */}
                    <div className="w-8 bg-gray-200 rounded-t-lg h-[48%]"></div>
                 </div>
                 <div className="flex flex-col items-center gap-1">
                    <div className="flex -space-x-2">
                        {avatars.map((src, i) => (
                           <img key={i} src={src} alt="user" className="w-5 h-5 rounded-full border border-white" />
                        ))}
                    </div>
                    <span className="text-gray-400 text-xs font-medium">Nov</span>
                 </div>
              </div>

            </div>
        </div>

      </div>
    </div>
  );
};

export default PlatformValue;