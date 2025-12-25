import React from 'react';
import { AlignLeft, ChevronDown, Filter } from 'lucide-react';

// --- Internal SVG Components for Brand Logos ---

const BehanceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.5 13.5H4C3.2 13.5 2.5 13 2.5 12C2.5 11 3 10.5 4 10.5H7.5V13.5Z" fill="#1769FF" />
    <path d="M4 7.5H7.5V10.5H4C3 10.5 2.5 10 2.5 9C2.5 8 3.2 7.5 4 7.5Z" fill="#1769FF" />
    <path d="M2.5 13.5V7.5H4V13.5H2.5Z" fill="#1769FF" />
    <path d="M10.5 8H14.5V9.5H10.5V8Z" fill="#1769FF" />
    <path d="M11 11.5H14C14.5 11.5 15 11.8 15 12.5C15 13.2 14.5 13.5 14 13.5H11V11.5Z" fill="#1769FF" />
    <text x="2" y="14" fontSize="14" fontWeight="900" fill="#1769FF" fontFamily="sans-serif">Bē</text>
  </svg>
);

const DribbbleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#EA4C89" strokeWidth="2" />
    <path d="M12 2C13.5 5 14.5 8 14.5 12C14.5 16 13.5 19 12 22" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
    <path d="M2.5 10C5.5 11 9 11.5 12 11.5C15 11.5 18.5 11 21.5 10" stroke="#EA4C89" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
  </svg>
);

const InstagramIcon = () => (
  <div className="w-5 h-5 rounded-md bg-gradient-to-tr from-[#FFD600] via-[#FF0100] to-[#D800B9] p-[1.5px]">
    <div className="bg-white w-full h-full rounded-[4px] flex items-center justify-center">
      <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-black/70"></div>
      <div className="absolute top-[5px] right-[5px] w-[1.5px] h-[1.5px] bg-black/70 rounded-full"></div>
    </div>
  </div>
);

// --- Component ---

const HorizontalChart = () => {
  return (
    <div className="bg-[#F3F4F6] p-6 rounded-[32px] w-full h-full flex flex-col font-sans shadow-sm">
      
      {/* --- Header --- */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2 text-gray-600">
          <AlignLeft className="w-5 h-5" />
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
        
        <button className="flex items-center gap-2 bg-[#F3F4F6] border border-gray-200 shadow-sm px-4 py-2 rounded-2xl hover:bg-white transition-colors">
          <span className="text-sm font-medium text-gray-700">Filters</span>
          <Filter className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* --- List Items --- */}
      <div className="flex flex-col gap-3">
        
        {/* Item 1: Dribbble */}
        <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 w-1/3">
            <DribbbleIcon />
            <span className="text-gray-500 text-xs font-medium">Dribbble</span>
          </div>
          <span className="text-gray-900 font-bold w-1/3 text-right text-xs">$227,459</span>
          <div className="w-1/3 flex justify-end">
            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full">43%</span>
          </div>
        </div>

        {/* Item 2: Instagram */}
        <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 w-1/3">
            <InstagramIcon />
            <span className="text-gray-500 text-xs font-medium">Insta</span>
          </div>
          <span className="text-gray-900 font-bold w-1/3 text-right text-xs">$142,823</span>
          <div className="w-1/3 flex justify-end">
            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full">27%</span>
          </div>
        </div>

        {/* Item 3: Behance */}
        <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 w-1/3">
            <BehanceIcon />
            <span className="text-gray-500 text-xs font-medium">Behance</span>
          </div>
          <span className="text-gray-900 font-bold w-1/3 text-right text-xs">$89,935</span>
          <div className="w-1/3 flex justify-end">
             <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full">11%</span>
          </div>
        </div>

        {/* Item 4: Google */}
        <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3 w-1/3">
            <GoogleIcon />
            <span className="text-gray-500 text-xs font-medium">Google</span>
          </div>
          <span className="text-gray-900 font-bold w-1/3 text-right text-xs">$37,028</span>
          <div className="w-1/3 flex justify-end">
             <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-full">7%</span>
          </div>
        </div>

      </div>

    </div>
  );
};

export default HorizontalChart;