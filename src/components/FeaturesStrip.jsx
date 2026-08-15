"use client";
import React from 'react';

export default function FeaturesStrip() {
  const features = [
    "Licensed online therapists who understand men",
    "Online sessions that make a real difference",
    "7 out of 10 people recover completely"
  ];

  // Repeat the features array enough times to fill ultra-wide screens twice
  // (6 sets of 3 = 18 total items)
  const repeatedFeatures = [...features, ...features, ...features, ...features, ...features, ...features];

  return (
    <section className="w-full bg-[#4974a5] py-4 overflow-hidden relative">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-content {
          display: flex;
          width: max-content;
          animation: scroll 120s linear infinite;
        }
        .marquee-content:hover {
          animation-play-state: paused;
        }
      `}} />
      <div className="marquee-content gap-10 md:gap-20 pr-10 md:pr-20">
        {repeatedFeatures.map((feature, index) => (
          <div key={index} className="flex items-center gap-3 shrink-0">
            <div className="bg-white rounded-full p-[2px] shrink-0">
              <svg className="w-4 h-4 text-[#4974a5]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-white text-[15px] sm:text-base font-medium whitespace-nowrap">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
