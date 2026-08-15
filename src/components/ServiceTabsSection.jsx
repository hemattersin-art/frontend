"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function ServiceTabsSection({ cmsData }) {
  const [activeTabIndex, setActiveTabIndex] = useState(0);

  if (!cmsData?.service_tabs || cmsData.service_tabs.length === 0) return null;

  const activeTab = cmsData.service_tabs[activeTabIndex];

  return (
    <section className="w-full bg-[#fcfdfd] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[800px] mx-auto">
        
        {/* Tabs Row */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          {cmsData.service_tabs.map((tab, idx) => {
            const isActive = activeTabIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTabIndex(idx)}
                className={`px-6 py-2.5 rounded-full text-[15px] font-semibold transition-all duration-300 border ${
                  isActive 
                    ? 'bg-[#37537F] text-white border-[#37537F] shadow-sm' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {tab.tab_name}
              </button>
            );
          })}
        </div>

        {/* Content Card */}
        <div className="bg-white rounded-3xl border border-gray-200 p-8 md:p-10 shadow-sm transition-all duration-300">
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {activeTab.title}
          </h2>
          
          <p className="text-gray-500 text-[15px] leading-relaxed mb-6">
            {activeTab.description}
          </p>

          <div className="mb-10 text-[15px] text-[#334155]">
            <span className="font-semibold text-gray-800">Duration:</span> {activeTab.duration}
          </div>

          {/* Footer / CTA Area */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-gray-100">
            
            <div className="text-[#a8705b] font-medium text-[15px]">
              {activeTab.price_text}
            </div>

            <Link 
              href={activeTab.button_link || "#"}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-500 text-[13px] font-bold hover:bg-gray-50 hover:text-gray-700 transition-colors uppercase tracking-wide"
            >
              {activeTab.button_text}
              <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}
