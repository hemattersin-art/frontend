"use client";
import React from 'react';
import Link from 'next/link';

export default function CtaBanner({ cmsData }) {
  if (!cmsData?.banner_title) return null;

  return (
    <section className="w-full bg-[#f8fafc] pt-8 md:pt-12 pb-16 md:pb-24">
      <div className="max-w-[1150px] mx-auto px-6 md:px-10 lg:px-12 relative">
        {/* Main Banner Container */}
        <div 
          className="relative w-full rounded-[32px] min-h-[100px] md:min-h-[120px] flex items-center overflow-visible z-0 border shadow-sm"
          style={{ backgroundImage: 'radial-gradient(circle at 0% 0%, #ffffff, #ffffff, #abd6ff)', borderColor: '#0035c3' }}
        >
          {/* Content Container */}
          <div className="relative z-10 px-8 md:px-12 lg:px-16 py-6 w-full lg:w-[75%] flex flex-col items-start gap-3">
            <h2 className="text-2xl md:text-3xl lg:text-[36px] font-medium text-gray-900 leading-[1.1] tracking-tight whitespace-pre-line max-w-[800px]">
              {cmsData.banner_title}
            </h2>
            {cmsData.banner_subtext && (
              <p className="text-gray-600 text-sm md:text-[15px] font-medium max-w-[800px] leading-relaxed mt-2">
                {cmsData.banner_subtext}
              </p>
            )}
            <div className="mt-2">
              <Link 
                href={cmsData.banner_cta_link || "/psychologists"} 
                className="inline-block px-6 py-2 rounded-full border-[1.5px] border-[#37537F] bg-transparent hover:bg-[#37537F] hover:text-white text-gray-900 font-bold text-[15px] transition-all shadow-sm uppercase tracking-wide"
              >
                {cmsData.banner_cta_text || "BOOK NOW"}
              </Link>
            </div>
          </div>
        </div>

        {/* Expert Image */}
        <div className="absolute right-0 md:right-4 lg:right-6 bottom-0 w-full lg:w-[35%] h-[95%] hidden lg:flex items-end justify-end pointer-events-none z-20">
          <img 
            src="/Aswathy%20chechi%20hematters.png"
            alt="Expert" 
            className="h-full w-auto object-contain object-bottom transform origin-bottom scale-[0.7]"
          />
        </div>
      </div>
    </section>
  );
}
