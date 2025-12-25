import React from 'react';
import { BarChart2, ChevronDown, Filter, ShoppingBag } from 'lucide-react';

// --- Internal SVG Components for Brand Logos ---

const BehanceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.5 13.5H4C3.2 13.5 2.5 13 2.5 12C2.5 11 3 10.5 4 10.5H7.5V13.5Z" fill="#1769FF" />
    <path d="M4 7.5H7.5V10.5H4C3 10.5 2.5 10 2.5 9C2.5 8 3.2 7.5 4 7.5Z" fill="#1769FF" />
    <path d="M2.5 13.5V7.5H4V13.5H2.5Z" fill="#1769FF" />
    <path d="M10.5 8H14.5V9.5H10.5V8Z" fill="#1769FF" />
    <path d="M11 11.5H14C14.5 11.5 15 11.8 15 12.5C15 13.2 14.5 13.5 14 13.5H11V11.5Z" fill="#1769FF" />
    <text x="2" y="14" fontSize="14" fontWeight="900" fill="#1769FF" fontFamily="sans-serif">Bē</text>
  </svg>
);

const DribbbleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#EA4C89" strokeWidth="2" />
    <path d="M12 2C13.5 5 14.5 8 14.5 12C14.5 16 13.5 19 12 22" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
    <path d="M2.5 10C5.5 11 9 11.5 12 11.5C15 11.5 18.5 11 21.5 10" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const InstagramIcon = () => (
  <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-[#FFD600] via-[#FF0100] to-[#D800B9] p-[1.5px]">
    <div className="bg-white w-full h-full rounded-[5px] flex items-center justify-center">
      <div className="w-3 h-3 rounded-full border-[1.5px] border-black/70"></div>
      <div className="absolute top-[6px] right-[6px] w-[2px] h-[2px] bg-black/70 rounded-full"></div>
    </div>
  </div>
);

// --- Component ---

const ReffererChart = () => {
  return (
    <div className="bg-[#F3F4F6] p-6 rounded-[32px] w-full h-full flex flex-col justify-between font-sans shadow-sm">
      
      {/* --- Header --- */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-1 text-gray-700">
          <BarChart2 className="w-6 h-6" />
          <ChevronDown className="w-4 h-4 text-gray-500" />
        </div>
        
        <button className="flex items-center gap-2 bg-[#F3F4F6] border border-gray-200 shadow-sm px-4 py-2 rounded-2xl hover:bg-white transition-colors">
          <span className="text-sm font-medium text-gray-700">Filters</span>
          <Filter className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* --- Chart Area --- */}
      <div className="flex items-end justify-between h-48 gap-3 px-1">
        
        {/* Bar 1: Behance (Pattern) */}
        <div className="w-full flex flex-col items-center gap-3" style={{ height: '60%' }}>
          <div className="w-full h-full rounded-2xl relative overflow-hidden bg-white/50 border border-white/40">
            {/* CSS Pattern Overlay */}
            <div 
              className="absolute inset-0 opacity-100"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  -45deg,
                  #ffffff,
                  #ffffff 6px,
                  #e5e7eb 6px,
                  #e5e7eb 8px
                )`
              }}
            ></div>
            <div className="absolute top-3 left-0 right-0 flex justify-center">
              <BehanceIcon />
            </div>
          </div>
        </div>

        {/* Bar 2: Dribbble (Solid White) */}
        <div className="w-full flex flex-col items-center gap-3" style={{ height: '85%' }}>
          <div className="w-full h-full bg-white rounded-2xl shadow-sm flex flex-col items-center pt-3">
             <DribbbleIcon />
          </div>
        </div>

        {/* Bar 3: Google (Solid White) */}
        <div className="w-full flex flex-col items-center gap-3" style={{ height: '55%' }}>
           <div className="w-full h-full bg-white rounded-2xl shadow-sm flex flex-col items-center pt-3">
             <GoogleIcon />
          </div>
        </div>

        {/* Bar 4: Instagram (Solid White) */}
        <div className="w-full flex flex-col items-center gap-3" style={{ height: '40%' }}>
           <div className="w-full h-full bg-white rounded-2xl shadow-sm flex flex-col items-center pt-3">
             <InstagramIcon />
          </div>
        </div>

        {/* Bar 5: Shopping (Pattern) */}
        <div className="w-full flex flex-col items-center gap-3" style={{ height: '75%' }}>
          <div className="w-full h-full rounded-2xl relative overflow-hidden bg-white/50 border border-white/40">
             {/* CSS Pattern Overlay */}
             <div 
              className="absolute inset-0 opacity-100"
              style={{
                backgroundImage: `repeating-linear-gradient(
                  -45deg,
                  #ffffff,
                  #ffffff 6px,
                  #e5e7eb 6px,
                  #e5e7eb 8px
                )`
              }}
            ></div>
            <div className="absolute top-3 left-0 right-0 flex justify-center">
               <ShoppingBag className="w-5 h-5 text-gray-800" strokeWidth={2.5} />
            </div>
          </div>
        </div>

      </div>

      {/* --- Footer --- */}
      <div className="mt-6">
        <p className="text-gray-500 text-sm font-medium">Deals amount</p>
        <div className="flex items-center gap-1 cursor-pointer">
          <p className="text-gray-900 font-bold text-base">by referrer category</p>
          <ChevronDown className="w-4 h-4 text-gray-500 mt-0.5" />
        </div>
      </div>

    </div>
  );
};

export default ReffererChart;