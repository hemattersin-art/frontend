"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function SpecialistsSection({ cmsData }) {
  if (!cmsData?.specialists_title) return null;

  return (
    <section className="w-full bg-[#0b1120] py-16 md:py-24 px-4 sm:px-6">
      <div className="max-w-[1300px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-[900px] mx-auto">
          {cmsData.specialists_badge && (
            <div className="flex items-center justify-center gap-2" style={{ marginBottom: '0px' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#3b82f6]"></div>
              <p className="text-sm font-medium text-gray-300 tracking-wide m-0">
                {cmsData.specialists_badge}
              </p>
            </div>
          )}
          <h2 className="text-[32px] md:text-[43px] font-semibold text-white leading-[1.1]" style={{ marginBottom: '16px', fontFamily: "'DM Sans', sans-serif", wordSpacing: '0px' }}>
            {cmsData.specialists_title}
          </h2>
          {cmsData.specialists_text && (
            <p className="text-gray-300 text-[1.1rem] leading-[1.6] font-normal max-w-[1000px] text-center mx-auto" style={{ textAlign: 'center' }}>
              {cmsData.specialists_text}
            </p>
          )}
        </div>

        {/* Cards Grid */}
        {cmsData.specialists_list && cmsData.specialists_list.length > 0 && (
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible md:pb-0 md:px-0 md:mx-0 gap-6">
            {cmsData.specialists_list.map((doc, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-[20px] p-6 flex flex-col flex-shrink-0 w-[320px] md:w-auto md:flex-shrink transition-transform hover:-translate-y-1 duration-300 shadow-xl"
              >
                
                {/* Card Top: Info & Image */}
                <div className="flex justify-between items-start mb-6">
                  <div className="flex-1 pr-4">
                    <h3 className="text-[17px] font-bold text-gray-900 mb-1 leading-snug">
                      {doc.name}
                    </h3>
                    <p className="text-[13px] text-gray-700 font-medium mb-3">
                      {doc.designation}
                    </p>
                    <Link 
                      href={doc.profile_link || "#"}
                      className="text-[12px] text-gray-400 hover:text-gray-600 underline underline-offset-2"
                    >
                      View Profile
                    </Link>
                  </div>
                  <div className="w-[85px] h-[85px] rounded-2xl bg-[#e6f0fa] overflow-hidden shrink-0 relative flex items-end justify-center pt-2">
                    <div className="relative w-full h-[90%]">
                      <Image 
                        src={doc.image_url || '/placeholder.png'} 
                        alt={doc.name}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                </div>

                {/* Card Middle: Details */}
                <div className="flex-1 flex flex-col">
                  
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <svg className="w-3.5 h-3.5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.381z" />
                    </svg>
                    <span className="text-[13px] font-bold text-gray-700">{doc.experience}</span>
                  </div>
                  
                  <div className="text-[13px] font-semibold text-gray-700 mb-4">
                    {doc.price}
                  </div>

                  <p className="text-[12.5px] text-gray-500 leading-relaxed mb-6">
                    {doc.bio}
                  </p>

                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <span className="text-[11px] text-gray-500 font-medium">Expertise :</span>
                    <div className="flex gap-1.5 flex-wrap">
                      {doc.expertise && doc.expertise.map((exp, i) => (
                        <span 
                          key={i} 
                          className={`text-[10px] px-2 py-0.5 rounded ${
                            exp.toLowerCase() === 'depression' || idx === 1 && i === 1 
                              ? 'bg-[#e0e7ff] text-[#3730a3] font-semibold' 
                              : 'bg-gray-100 text-gray-500'
                          }`}
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-[11px] text-gray-500 mb-6 font-medium">
                    Language : <span className="text-gray-700 font-semibold">{doc.languages}</span>
                  </div>
                </div>

                {/* Card Bottom: CTA */}
                <div className="flex items-end justify-between pt-4 border-t border-gray-100">
                  <div>
                    <div className="text-[11px] text-gray-500 font-medium mb-1">
                      Next Availablity
                    </div>
                    <div className="text-[11px] text-gray-600 font-medium">
                      {doc.next_availability}
                    </div>
                  </div>
                  <Link 
                    href={doc.book_link || "#"}
                    className="bg-[#2B59FF] text-white text-[13px] font-semibold px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Book Now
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
