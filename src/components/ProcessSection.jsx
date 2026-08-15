"use client";
import React from 'react';
import Image from 'next/image';

export default function ProcessSection({ cmsData }) {
  if (!cmsData?.process_title) return null;

  return (
    <section className="w-full bg-[#fcfdfd] py-16 md:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24 max-w-[900px] mx-auto">
          {cmsData.process_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#4974a5]"></div>
              <p className="text-sm font-medium text-gray-700 tracking-wide m-0">
                {cmsData.process_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-[#0f172a] leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.process_title}
          </h2>
          {cmsData.process_text && (
            <div className="w-full flex justify-center">
              <p className="text-[#334155] text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
                {cmsData.process_text}
              </p>
            </div>
          )}
        </div>

        {/* Complex Layout (Desktop Overlap, Mobile Stack) */}
        <div className="relative w-full max-w-[850px] mx-auto flex flex-col lg:block">
          
          {/* Main Background Image */}
          <div className="relative w-full aspect-[4/3] lg:aspect-[1.5/1] rounded-[32px] overflow-hidden shadow-sm lg:shadow-none mb-8 lg:mb-0 z-0 order-2 lg:order-none">
            <Image 
              src={cmsData.process_image_url || '/placeholder.png'}
              alt={cmsData.process_title}
              fill
              className="object-cover"
            />
          </div>

          {/* Left Side: Floating Steps */}
          <div className="w-full lg:absolute lg:left-[-18%] lg:top-[5%] lg:w-[380px] flex flex-col gap-4 z-10 order-1 lg:order-none mb-8 lg:mb-0">
            {cmsData.process_steps && cmsData.process_steps.map((step, idx) => (
              <div 
                key={idx}
                className={`bg-white rounded-2xl p-5 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-50 flex flex-col
                  ${idx % 2 !== 0 ? 'lg:ml-8' : ''}
                `}
              >
                <h3 className="text-[17px] font-bold text-[#0f172a] mb-1.5 leading-tight">
                  {step.title}
                </h3>
                <p className="text-[#64748b] text-[13px] leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right Side: Therapist Profile Card */}
          {cmsData.process_therapist && (
            <div className="w-full lg:absolute lg:right-[-18%] lg:top-1/2 lg:-translate-y-1/2 lg:w-[360px] bg-white rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-50 z-10 order-3 lg:order-none">
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 relative">
                  <Image src={cmsData.process_therapist.image || '/placeholder.png'} alt={cmsData.process_therapist.name} fill className="object-cover" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-gray-900 leading-tight mb-0.5">{cmsData.process_therapist.name}</h4>
                  <p className="text-[13px] text-gray-500 font-medium">{cmsData.process_therapist.role}</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-[13px] font-semibold text-gray-600 w-24 shrink-0">Specialities</span>
                  <div className="flex flex-wrap gap-2">
                    {cmsData.process_therapist.specialities?.map((spec, i) => (
                      <span key={i} className="bg-[#e2e8f0] px-2.5 py-1 rounded-md text-[11px] font-bold text-gray-700">{spec}</span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-semibold text-gray-600 w-24 shrink-0">Experience</span>
                  <span className="text-[13px] font-bold text-gray-800">{cmsData.process_therapist.experience}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-semibold text-gray-600 w-24 shrink-0">Language</span>
                  <span className="text-[13px] font-bold text-gray-800">{cmsData.process_therapist.languages?.join('    ')}</span>
                </div>
              </div>

              <p className="text-[12px] md:text-[13px] text-[#64748b] leading-relaxed">
                {cmsData.process_therapist.bio}
              </p>
            </div>
          )}
          
        </div>

        {/* CTA Button */}
        {cmsData.process_cta_text && (
          <div className="w-full flex justify-center mt-16 lg:mt-24">
            <button className="bg-[#37537F] hover:bg-[#243b5e] text-white font-bold py-3.5 px-10 rounded-full transition-colors text-[15px] shadow-sm">
              {cmsData.process_cta_text}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
