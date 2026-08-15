"use client";
import React from 'react';

export default function HowItHelpsSection({ cmsData }) {
  if (!cmsData?.helps_title) return null;

  return (
    <section className="w-full bg-[#fcfdfd] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto text-center">
        {/* Badge */}
        {cmsData.helps_badge && (
          <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
            <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
              {cmsData.helps_badge}
            </p>
          </div>
        )}

        {/* Title */}
        <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
          {cmsData.helps_title}
        </h2>

        {/* Paragraph */}
        {cmsData.helps_text && (
          <div className="w-full flex justify-center mb-16">
            <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
              {cmsData.helps_text}
            </p>
          </div>
        )}

        {/* Cards */}
        {cmsData.helps_cards && cmsData.helps_cards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-12">
            {cmsData.helps_cards.map((card, idx) => (
              <div 
                key={idx} 
                className="border-[1.5px] border-[#64748b] rounded-2xl p-6 lg:p-8 flex flex-col items-center justify-start text-center bg-white hover:shadow-md transition-shadow"
              >
                <h3 className="text-xl lg:text-2xl font-bold text-[#4974a5] mb-4 text-center" style={{ textAlign: 'center' }}>
                  {card.title}
                </h3>
                <p className="text-[#334155] text-[15px] leading-relaxed text-center font-medium" style={{ textAlign: 'center' }}>
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* CTA Button */}
        {cmsData.helps_cta_text && (
          <div className="w-full flex justify-center mt-6">
            <button className="bg-[#37537F] hover:bg-[#243b5e] text-white font-bold py-3.5 px-10 rounded-full transition-colors text-[15px] shadow-sm">
              {cmsData.helps_cta_text}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
