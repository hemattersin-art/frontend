"use client";
import React, { useState } from 'react';

export default function SimpleFaqSection({ cmsData }) {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = cmsData?.faqs || [];

  if (faqs.length === 0) return null;

  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1000px] mx-auto">
        
        {/* Title */}
        <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
          FAQ's
        </h2>

        {/* Accordion List */}
        <div className="flex flex-col">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className="border-b border-[#e2e8f0] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between py-6 text-left hover:opacity-80 transition-opacity focus:outline-none"
                >
                  <span className="text-[17px] font-medium text-[#1e293b] pr-6">
                    {faq.question}
                  </span>
                  <svg 
                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 ease-in-out shrink-0 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0 pb-0'
                  }`}
                >
                  <p className="text-[15px] text-[#475569] leading-relaxed pr-8">
                    {faq.answer || "Answer coming soon."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
