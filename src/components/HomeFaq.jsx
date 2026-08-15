"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_DATA = [
  {
    q: "Can I have therapy sessions entirely in Malayalam?",
    a: "Yes, we have native Malayalam-speaking psychologists who can conduct sessions entirely in Malayalam to ensure comfortable and effective communication."
  },
  {
    q: "I often experience anxiety - Am I overthinking things?",
    a: "Anxiety often involves patterns of overthinking, but it's more than just that. It's a physiological and emotional response. Therapy can help you understand these patterns and provide tools to manage them."
  },
  {
    q: "Is online therapy just as effective as traditional therapy?",
    a: "Research consistently shows that online therapy is just as effective as in-person therapy for many concerns, including anxiety and depression, with the added benefit of being in your own comfortable environment."
  },
  {
    q: "Is online counseling a good option for family issues?",
    a: "Absolutely. Online counseling can facilitate family sessions where everyone joins from a safe space, helping to improve communication and resolve conflicts effectively."
  },
  {
    q: "Can i book a Malayali Psychologist while am outside the country?",
    a: "Yes, our services are accessible globally. You can book and attend sessions with our Malayali psychologists from anywhere in the world."
  },
  {
    q: "I don't have a mental health condition, but I'm not feeling happy. Can therapy help?",
    a: "Therapy isn't just for diagnosed conditions. It's a space for self-discovery, understanding emotional blocks, and finding ways to live a more fulfilling and happy life."
  }
];

export default function HomeFaq() {
  const [openId, setOpenId] = useState(null);

  return (
    <section className="w-full bg-white py-24 md:py-32">
      <div className="max-w-[1200px] mx-auto px-8 md:px-12 lg:px-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 md:mb-16 tracking-tight">
          FAQ&apos;s
        </h2>

        <div className="space-y-0">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openId === index;
            return (
              <div 
                key={index} 
                className="border-b border-gray-100 last:border-b-0"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : index)}
                  className="w-full py-8 flex items-center justify-between text-left group transition-all"
                >
                  <span className={`text-lg md:text-xl font-medium transition-colors duration-300 ${isOpen ? 'text-[#2B59FF]' : 'text-gray-700 group-hover:text-gray-900'}`}>
                    {item.q}
                  </span>
                  <ChevronDown 
                    className={`w-6 h-6 text-gray-400 transition-transform duration-500 ease-in-out ${isOpen ? 'rotate-180 text-[#2B59FF]' : 'rotate-0'}`} 
                    strokeWidth={1.5}
                  />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 pb-8' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-4xl">
                    {item.a}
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
