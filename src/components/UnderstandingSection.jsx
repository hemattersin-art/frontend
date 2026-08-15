"use client";
import React from 'react';

export default function UnderstandingSection({ cmsData }) {
  if (!cmsData?.understanding_title) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1100px] mx-auto text-center">
        {/* Badge */}
        {cmsData.understanding_badge && (
          <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
            <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
              {cmsData.understanding_badge}
            </p>
          </div>
        )}

        {/* Title */}
        <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
          {cmsData.understanding_title}
        </h2>

        {/* Paragraphs */}
        <div className="w-full flex justify-center mb-8">
          <div className="text-[#334155] text-[1.1rem] leading-[1.6] space-y-8 max-w-[1000px] font-normal text-center mx-auto">
            {cmsData.understanding_text && <p>{cmsData.understanding_text}</p>}
            {cmsData.understanding_text_2 && <p>{cmsData.understanding_text_2}</p>}
          </div>
        </div>

        {/* Cards */}
        {cmsData.understanding_cards && cmsData.understanding_cards.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8 px-4 md:px-12">
            {cmsData.understanding_cards.map((card, idx) => (
              <div 
                key={idx} 
                className="border-[1.5px] border-[#94a3b8] rounded-2xl p-2 flex flex-col items-center justify-start text-center bg-white"
              >
                <h3 className="text-xl font-bold text-[#37537F] text-center" style={{ textAlign: 'center', marginBottom: '6px' }}>
                  {card.title}
                </h3>
                <div className="border border-[#cbd5e1] rounded-xl p-2 w-full flex-grow flex items-center justify-center bg-gradient-to-t from-[#e6f0fa] to-white">
                  <p className="text-[#334155] text-[15px] leading-snug text-center m-0" style={{ textAlign: 'center', fontFamily: "'Work Sans', sans-serif" }}>
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Conclusion */}
        {cmsData.understanding_conclusion && (
          <div className="w-full flex justify-center mb-10">
            <p className="text-[#334155] text-[1.1rem] leading-[1.6] max-w-[1000px] font-normal text-center mx-auto">
              {cmsData.understanding_conclusion}
            </p>
          </div>
        )}

        {/* CTA Button */}
        {cmsData.understanding_cta_text && (
          <button className="bg-[#37537F] hover:bg-[#243b5e] text-white font-bold py-3 px-10 rounded-full transition-colors text-[15px] shadow-sm">
            {cmsData.understanding_cta_text}
          </button>
        )}
      </div>
    </section>
  );
}
