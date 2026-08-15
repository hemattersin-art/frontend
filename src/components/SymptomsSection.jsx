"use client";
import React from 'react';
import Image from 'next/image';

export default function SymptomsSection({ cmsData }) {
  if (!cmsData?.symptoms_title) return null;

  return (
    <section className="w-full bg-[#f8fafc] py-20 md:py-28 px-6 md:px-12 relative overflow-hidden">
      {/* Subtle background glow behind the image area */}
      <div className="absolute top-1/2 left-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/3 opacity-50 pointer-events-none"></div>

      <div className="max-w-[1050px] mx-auto relative z-10">
        
        {/* Header Text */}
        <div className="text-center mb-8 max-w-[900px] mx-auto">
          {cmsData.symptoms_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.symptoms_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.symptoms_title}
          </h2>
          {cmsData.symptoms_text && (
            <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
              {cmsData.symptoms_text}
            </p>
          )}
        </div>

        {/* 3-Column Cards Grid (No Image) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(() => {
            let list = cmsData.symptoms_list || [];
            if (list.length > 0 && list.length < 9) {
              const defaultExtras = [
                { title: "Constant Fatigue", description: "Feeling tired all the time despite getting enough sleep." },
                { title: "Loss of Interest", description: "No longer finding joy in hobbies or activities you once loved." },
                { title: "Trouble Concentrating", description: "Struggling to focus on tasks or making simple decisions." }
              ];
              list = [...list, ...defaultExtras.slice(0, 9 - list.length)];
            }
            
            return list.map((symptom, idx) => (
              <div 
                key={idx}
                className="bg-white border border-[#cbd5e1] rounded-2xl p-6 flex flex-col justify-start hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2" style={{ marginBottom: '6px' }}>
                  <div className="w-[20px] h-[20px] rounded-full bg-[#37537F] flex items-center justify-center shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                  <h3 
                    className="font-bold text-[19px] leading-tight"
                    style={{ color: '#37537F' }}
                  >
                    {symptom.title}
                  </h3>
                </div>
                <p className="text-[#64748b] text-[14.5px] leading-relaxed pl-[28px]">
                  {symptom.description}
                </p>
              </div>
            ));
          })()}
        </div>

      </div>
    </section>
  );
}
