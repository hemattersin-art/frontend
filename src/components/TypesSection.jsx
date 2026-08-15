"use client";
import React from 'react';

export default function TypesSection({ cmsData }) {
  if (!cmsData?.types_title) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1300px] mx-auto">
        {/* Header */}
        <div className="text-center mb-16 max-w-[1000px] mx-auto">
          {cmsData.types_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.types_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.types_title}
          </h2>
          {cmsData.types_text && (
            <div className="w-full flex justify-center">
              <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
                {cmsData.types_text}
              </p>
            </div>
          )}
        </div>

        {/* Grid */}
        {cmsData.types_list && cmsData.types_list.length > 0 && (
          <div className="flex flex-col gap-4 mb-12 max-w-[850px] mx-auto">
            {cmsData.types_list.slice(0, 6).map((type, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200 rounded-[8px] p-5 lg:p-6 flex flex-col justify-start"
              >
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-[22px] h-[22px] mt-[2px] rounded-full bg-[#37537F] flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-[17px] md:text-[18px] font-bold text-[#0f172a] leading-snug">
                    {type.title}
                  </h3>
                </div>
                <p className="text-[#334155] text-[15px] leading-[1.6] pl-[34px]">
                  {type.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Button */}
        {cmsData.types_cta_text && (
          <div className="w-full flex justify-center mt-4">
            <button className="bg-[#37537F] hover:bg-[#243b5e] text-white font-bold py-3.5 px-10 rounded-full transition-colors text-[15px] shadow-sm">
              {cmsData.types_cta_text}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
