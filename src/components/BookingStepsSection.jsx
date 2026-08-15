"use client";
import React, { useState } from 'react';
import Image from 'next/image';

export default function BookingStepsSection({ cmsData }) {
  const [activeStep, setActiveStep] = useState(0);

  if (!cmsData?.booking_title) return null;

  return (
    <section className="w-full bg-[#fcfdfd] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-[800px] mx-auto">
          {cmsData.booking_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B59FF]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.booking_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.booking_title}
          </h2>
          {cmsData.booking_text && (
            <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
              {cmsData.booking_text}
            </p>
          )}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Steps */}
          <div className="flex flex-col gap-2">
            {cmsData.booking_steps && cmsData.booking_steps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div 
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer transition-all duration-300 rounded-2xl p-6 ${
                    isActive 
                      ? 'bg-[#f4f8ff] border border-blue-100 shadow-[0_4px_20px_rgb(43,89,255,0.08)]' 
                      : 'hover:bg-gray-50 border border-transparent'
                  }`}
                >
                  <div className="flex gap-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[16px] font-bold transition-colors ${
                      isActive 
                        ? 'bg-blue-100 text-[#2B59FF]' 
                        : 'bg-[#f0f4f8] text-[#475569]'
                    }`}>
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className={`text-[1.15rem] font-bold mb-2 transition-colors ${
                        isActive ? 'text-[#2B59FF]' : 'text-[#334155]'
                      }`}>
                        {step.title}
                      </h3>
                      <p className="text-[#475569] text-[15px] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Image container */}
          <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-[4/5] bg-gradient-to-tr from-[#f8faff] to-[#eff4ff] rounded-[32px] overflow-hidden flex items-center justify-center p-8 border border-blue-50">
            {/* Soft decorative blur behind image */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80%] h-[80%] bg-blue-100 rounded-full blur-[80px] opacity-60"></div>
              <div className="absolute w-[60%] h-[60%] bg-purple-100 rounded-full blur-[60px] opacity-40 translate-x-10 translate-y-10"></div>
            </div>
            
            {/* The main image mockup */}
            <div className="relative w-full h-full max-w-[400px] z-10 shadow-2xl rounded-[24px] overflow-hidden bg-white border-[4px] border-white">
              <Image 
                src={cmsData.booking_image_url || '/placeholder.png'}
                alt="Booking Process"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
