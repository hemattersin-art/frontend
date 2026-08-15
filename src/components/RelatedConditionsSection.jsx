"use client";
import React from 'react';
import Link from 'next/link';

export default function RelatedConditionsSection({ cmsData }) {
  if (!cmsData?.conditions_title) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1280px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-[900px] mx-auto">
          {cmsData.conditions_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.conditions_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.conditions_title}
          </h2>
        </div>

        {/* Cards Grid */}
        {cmsData.conditions_list && cmsData.conditions_list.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cmsData.conditions_list.map((condition, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-[16px] p-8 border border-gray-200 flex flex-col hover:shadow-lg transition-shadow duration-300 group"
              >
                
                {/* Icon (Stack/Layers) */}
                <div className="mb-6">
                  <svg width="40" height="44" viewBox="0 0 40 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 1L38 10L20 19L2 10L20 1Z" fill="#60a5fa" fillOpacity="0.5"/>
                    <path d="M20 9L38 18L20 27L2 18L20 9Z" fill="#3b82f6" fillOpacity="0.7"/>
                    <path d="M20 17L38 26L20 35L2 26L20 17Z" fill="#2563eb"/>
                  </svg>
                </div>

                {/* Title */}
                <h3 className="text-[20px] font-bold text-[#1e293b] mb-4 flex items-center gap-2">
                  {condition.title}
                  <span className="opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                    &rarr;
                  </span>
                </h3>

                {/* Description */}
                <p className="text-[14.5px] text-gray-600 leading-relaxed mb-8 flex-1">
                  {condition.description}
                </p>

                {/* Footer Link */}
                <div className="mt-auto">
                  <Link 
                    href={condition.link_url || "#"}
                    className="text-[15px] font-bold text-[#0f172a] hover:text-blue-600 transition-colors"
                  >
                    {condition.link_text || "View More"}
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
