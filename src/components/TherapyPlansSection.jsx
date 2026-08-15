"use client";
import React from 'react';

export default function TherapyPlansSection({ cmsData }) {
  if (!cmsData?.plans_title) return null;

  return (
    <section className="w-full bg-[#f8f9fa] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 max-w-[800px] mx-auto">
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.plans_title}
          </h2>
          {cmsData.plans_text && (
            <div className="w-full flex justify-center">
              <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
                {cmsData.plans_text}
              </p>
            </div>
          )}
        </div>

        {/* Cards Grid */}
        {cmsData.plans_list && cmsData.plans_list.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {cmsData.plans_list.map((plan, idx) => (
              <div 
                key={idx}
                className="bg-[#fcfdfd] border border-[#cbd5e1] rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:shadow-lg transition-shadow duration-300"
              >
                <div>
                  <h3 className="text-[1.2rem] font-bold text-[#0f172a] mb-4 leading-tight">
                    {plan.title}
                  </h3>
                  <p className="text-[#475569] text-[15px] leading-relaxed mb-8">
                    {plan.description}
                  </p>
                </div>
                
                {plan.price && (
                  <div className="text-[#37537F] font-semibold text-[16px] mt-auto">
                    {plan.price}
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
