"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Testimonials3DSection({ cmsData }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = cmsData?.testimonials_list || [];

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  if (!cmsData?.testimonials_title || testimonials.length === 0) return null;

  const handlePrev = () => {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  const handleNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const getVisibleCards = () => {
    if (testimonials.length === 1) return [null, testimonials[0], null];
    if (testimonials.length === 2) {
      return [testimonials[activeIndex === 0 ? 1 : 0], testimonials[activeIndex], testimonials[activeIndex === 0 ? 1 : 0]];
    }
    const leftIndex = activeIndex === 0 ? testimonials.length - 1 : activeIndex - 1;
    const rightIndex = (activeIndex + 1) % testimonials.length;
    return [testimonials[leftIndex], testimonials[activeIndex], testimonials[rightIndex]];
  };

  const [leftCard, centerCard, rightCard] = getVisibleCards();

  const CardContent = ({ data }) => (
    <div className="h-full flex flex-col">
      <div className="text-[#f1f5f9] mb-4">
        <svg width="45" height="35" viewBox="0 0 45 35" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.6842 35L19 22.8462C16.3158 22.8462 14.1579 21.9231 12.5263 20.0769C10.8947 18.2308 10.0789 15.9615 10.0789 13.2692V0H0V15C0 20.3846 1.78947 25.1923 5.36842 29.4231L13.6842 35ZM39.6842 35L45 22.8462C42.3158 22.8462 40.1579 21.9231 38.5263 20.0769C36.8947 18.2308 36.0789 15.9615 36.0789 13.2692V0H26V15C26 20.3846 27.7895 25.1923 31.3684 29.4231L39.6842 35Z" />
        </svg>
      </div>
      <p className="text-[#475569] text-[14.5px] leading-relaxed font-medium mb-8 flex-1">
        {data.text}
      </p>
      <div className="flex items-center gap-4 mt-auto">
        <div className="w-12 h-12 rounded-full overflow-hidden relative bg-gray-100 shrink-0">
          <Image 
            src={data.avatar || '/placeholder.png'} 
            alt={data.author}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold text-[#1e293b] text-[15px]">{data.author}</h4>
          <p className="text-[#64748b] text-[13px]">{data.title}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full bg-[#fcfdfd] py-16 md:py-24 px-4 overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-[800px] mx-auto">
          {cmsData.testimonials_badge && (
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-[#2B59FF]"></div>
              <span className="text-sm font-medium text-gray-700 tracking-wide">
                {cmsData.testimonials_badge}
              </span>
            </div>
          )}
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] tracking-tight">
            {cmsData.testimonials_title}
          </h2>
        </div>

        {/* 3D Carousel Container */}
        <div className="relative h-[420px] md:h-[400px] max-w-[1100px] mx-auto flex items-center justify-center">
          
          {/* Left Card */}
          {leftCard && testimonials.length > 1 && (
            <div 
              className="absolute left-0 lg:-left-4 z-0 w-[85%] md:w-[60%] lg:w-[480px] h-[320px] md:h-[340px] transition-all duration-700 ease-in-out cursor-pointer opacity-40 scale-[0.85] origin-right blur-[1px] hover:opacity-60"
              onClick={handlePrev}
            >
              <div className="w-full h-full bg-white rounded-3xl p-8 border border-gray-100 shadow-sm pointer-events-none">
                <CardContent data={leftCard} />
              </div>
            </div>
          )}

          {/* Right Card */}
          {rightCard && testimonials.length > 1 && (
            <div 
              className="absolute right-0 lg:-right-4 z-0 w-[85%] md:w-[60%] lg:w-[480px] h-[320px] md:h-[340px] transition-all duration-700 ease-in-out cursor-pointer opacity-40 scale-[0.85] origin-left blur-[1px] hover:opacity-60"
              onClick={handleNext}
            >
              <div className="w-full h-full bg-white rounded-3xl p-8 border border-gray-100 shadow-sm pointer-events-none">
                <CardContent data={rightCard} />
              </div>
            </div>
          )}

          {/* Center (Active) Card */}
          {centerCard && (
            <div className="absolute z-10 w-[95%] md:w-[75%] lg:w-[580px] h-auto min-h-[350px] transition-all duration-700 ease-in-out transform scale-100 shadow-[0_20px_50px_rgba(0,0,0,0.08)] bg-white rounded-3xl p-8 md:p-10 border border-gray-50">
              <CardContent data={centerCard} />
            </div>
          )}

          {/* Navigation Controls (Mobile) */}
          <div className="absolute -bottom-8 left-0 right-0 flex justify-center gap-4 md:hidden">
            <button onClick={handlePrev} className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-gray-500">
              &larr;
            </button>
            <button onClick={handleNext} className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center text-gray-500">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
