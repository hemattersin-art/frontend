"use client";
import React from 'react';

export default function WhyChooseSection({ cmsData }) {
  if (!cmsData?.why_title) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1300px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14 md:mb-20 max-w-[900px] mx-auto">
          {cmsData.why_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.why_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.why_title}
          </h2>
          {cmsData.why_text && (
            <div className="w-full flex justify-center">
              <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
                {cmsData.why_text}
              </p>
            </div>
          )}
        </div>

        {/* Grid of Cards */}
        {cmsData.why_cards && cmsData.why_cards.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cmsData.why_cards.map((card, idx) => (
              <div 
                key={idx}
                className="bg-white border-[1.5px] border-[#e2e8f0] rounded-[24px] p-7 md:p-8 flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-start justify-between mb-4 gap-4">
                    <h3 className="text-[1.15rem] font-bold text-[#0f172a] leading-tight group-hover:text-[#37537F] transition-colors">
                      {card.title}
                    </h3>
                    <div className="text-[#8ba3c7] shrink-0 mt-0.5">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="M9 12l2 2 4-4" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-[#64748b] text-[15px] leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>
                
                {card.highlight && (
                  <div className="flex items-center gap-2.5 pt-5 border-t border-gray-100">
                    <svg className="w-4 h-4 text-[#37537F]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[14px] font-semibold text-gray-800">
                      {card.highlight}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
