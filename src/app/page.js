"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Shield, Users, Globe, ChevronRight, Star, ChevronLeft, MessageSquare, UserCheck, Calendar, Video, ArrowRight, Clock, CheckCircle2, Award, Phone, Video as VideoIcon, Mic, X } from 'lucide-react';
import BlogTeaser from '@/components/BlogTeaser';
import Hero from '@/components/Hero';
import HomeFaq from '@/components/HomeFaq';

export default function Home() {
  const therapyTags = [
    { label: "Anger Management", color: "bg-cyan-50" },
    { label: "Anxiety and Stress", color: "bg-yellow-50" },
    { label: "Childhood abuse", color: "bg-emerald-50" },
    { label: "Chronic Illness", color: "bg-gray-50" },
    { label: "Depression", color: "bg-amber-50" },
    { label: "Eating Disorder", color: "bg-lime-50" },
    { label: "Emotional abuse", color: "bg-slate-50" },
    { label: "Family Conflict", color: "bg-pink-50" },
    { label: "Grief and trauma", color: "bg-sky-50" },
    { label: "PTSD", color: "bg-yellow-50" },
    { label: "OCD", color: "bg-purple-50" },
    { label: "Relationship", color: "bg-orange-50" },
    { label: "Low self-esteem", color: "bg-blue-50" },
    { label: "and more", color: "bg-rose-50" }
  ];

  const services = [
    {
      title: <>Individual <br /> Support</>,
      description: "Support to manage stress, anxiety, and daily pressures while improving your emotional strength",
      price: "Starting from 799/-",
      link: "/psychologists"
    },
    {
      title: <>Relationship <br /> Support</>,
      description: "Support to manage stress, anxiety, and daily pressures while improving your emotional strength",
      price: "Starting from 799/-",
      link: "/psychologists"
    },
    {
      title: <>Sexual <br /> Issues</>,
      description: "Support to manage stress, anxiety, and daily pressures while improving your emotional strength",
      price: "Starting from 799/-",
      link: "/psychologists"
    },
    {
      title: <>Free Self <br /> Test</>,
      description: "Support to manage stress, anxiety, and daily pressures while improving your emotional strength",
      price: "Free Test",
      link: "/assessments",
      isFree: true
    }
  ];

  const experts = [
    {
      name: "Aswathy Usha Raman",
      experience: "3+ Years",
      title: "Licensed Marriage and Family Therapist",
      languages: ["English", "Hindi", "Malayalam"],
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=500&auto=format&fit=crop"
    },
    {
      name: "Rahul Sharma",
      experience: "5+ Years",
      title: "Clinical Psychologist",
      languages: ["English", "Hindi", "Punjabi"],
      image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=400&h=500&auto=format&fit=crop"
    },
    {
      name: "Priya Lakshmi",
      experience: "4+ Years",
      title: "Cognitive Behavioral Therapist",
      languages: ["English", "Tamil", "Malayalam"],
      image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=400&h=500&auto=format&fit=crop"
    },
    {
      name: "Vikram Mehta",
      experience: "6+ Years",
      title: "Mental Health Counselor",
      languages: ["English", "Hindi", "Gujarati"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=500&auto=format&fit=crop"
    }
  ];

  const howItWorks = [
    {
      id: "1.",
      title: "Choose Your Concern",
      description: "Choose your concern online or message us on WhatsApp",
      image: "/1.webp"
    },
    {
      id: "2.",
      title: "Choose your Therapist",
      description: "Pick a qualified psychologist you feel comfortable with.",
      image: "/2.webp"
    },
    {
      id: "3.",
      title: "Schedule Your Session",
      description: "Choose a time that works for you and book instantly.",
      image: "/3.webp"
    },
    {
      id: "4.",
      title: "Start Your Session",
      description: "Join your private online session and talk freely.",
      image: "/4.webp"
    }
  ];

  const flowSteps = [
    {
      id: "1",
      title: "Register",
      description: "Tell us what you're going through using our secure intake form. You can be appointment-ready in under 5 minutes.",
      mockupType: "form"
    },
    {
      id: "2",
      title: "Meet Your Care Team",
      description: "Connect with a clinical intake specialist who will listen, understand your needs, and help build a care plan that fits your life.",
      mockupType: "specialist"
    },
    {
      id: "3",
      title: "Start Treatment",
      description: "Begin therapy or treatment with a licensed provider matched to your specific concerns and goals.",
      mockupType: "session"
    },
    {
      id: "4",
      title: "Continue Your Care",
      description: "Stay supported with ongoing follow-up from your care team, every step of the way.",
      mockupType: "dashboard"
    }
  ];

  const [expertIndex, setExpertIndex] = useState(0);
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setExpertIndex((prev) => (prev + 1) % experts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [experts.length]);

  const nextExpert = () => setExpertIndex((prev) => (prev + 1) % experts.length);
  const prevExpert = () => setExpertIndex((prev) => (prev - 1 + experts.length) % experts.length);

  // Mockup Content Renderers
  const renderMockupContent = () => {
    const step = flowSteps[activeFlowStep];
    
    switch (step.mockupType) {
      case 'form':
        return (
          <div className="p-8 flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h4 className="text-xl font-black text-gray-900 leading-tight mb-8">
              Get started in just <br /> <span className="text-[#2B59FF]">5 minutes</span>
            </h4>
            <div className="w-full space-y-4 mb-8">
              <div className="text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1.5 block">First Name</label>
                <div className="w-full h-11 bg-white rounded-xl border border-gray-200 flex items-center px-4 text-sm text-gray-300">John</div>
              </div>
              <div className="text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1.5 block">Last Name</label>
                <div className="w-full h-11 bg-white rounded-xl border border-gray-200 flex items-center px-4 text-sm text-gray-300">Doe</div>
              </div>
              <div className="text-left">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 mb-1.5 block">State</label>
                <div className="w-full h-11 bg-white rounded-xl border border-gray-200 flex items-center justify-between px-4 text-sm text-gray-300 font-medium">
                  Maharashtra
                  <ChevronDown className="w-4 h-4 text-[#2B59FF]" />
                </div>
              </div>
            </div>
            <button className="w-full h-12 bg-[#2B59FF] text-white rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-blue-200">
              Sign Up
            </button>
          </div>
        );
      
      case 'specialist':
        return (
          <div className="p-8 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full border-4 border-white shadow-xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200&h=200&auto=format&fit=crop" alt="Specialist" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-emerald-500 border-2 border-white rounded-full"></div>
            </div>
            <h4 className="text-xl font-black text-gray-900 mb-1 text-center">Meet Dr. Priya</h4>
            <p className="text-[#2B59FF] font-bold text-xs uppercase tracking-widest mb-6">Intake Specialist</p>
            
            <div className="w-full bg-white rounded-2xl p-4 border border-gray-100 shadow-sm space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#2B59FF]">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Session Mode</p>
                  <p className="text-xs font-bold text-gray-900">Confidential Video Call</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500">
                  <Shield className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Privacy</p>
                  <p className="text-xs font-bold text-gray-900">End-to-End Encrypted</p>
                </div>
              </div>
            </div>
            
            <button className="w-full h-12 bg-[#2B59FF] text-white rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
              <VideoIcon className="w-4 h-4" />
              Join Call
            </button>
          </div>
        );

      case 'session':
        return (
          <div className="relative h-[480px] w-full animate-in fade-in zoom-in-95 duration-500 overflow-hidden bg-gray-900 flex flex-col">
            <div className="flex-1 relative">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&h=600&auto=format&fit=crop" alt="Therapy Session" className="w-full h-full object-cover opacity-80" />
              <div className="absolute top-4 right-4 w-24 h-32 rounded-lg border-2 border-white/20 overflow-hidden shadow-2xl bg-gray-800">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=300&auto=format&fit=crop" alt="You" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="text-[10px] font-bold text-white uppercase tracking-widest drop-shadow-md">Session in Progress</span>
                </div>
                <h5 className="text-white font-bold text-lg drop-shadow-md">CBT Therapy Session</h5>
              </div>
            </div>
            <div className="h-20 bg-gray-950/50 backdrop-blur-md flex items-center justify-center gap-4 border-t border-white/5">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><Mic className="w-5 h-5" /></div>
              <div className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center text-white shadow-lg shadow-red-500/20"><Phone className="w-6 h-6 rotate-[135deg]" /></div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"><VideoIcon className="w-5 h-5" /></div>
            </div>
          </div>
        );

      case 'dashboard':
        return (
          <div className="p-6 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h4 className="text-lg font-black text-gray-900">Your Progress</h4>
                <p className="text-[10px] text-[#2B59FF] font-bold uppercase tracking-widest">Active Plan</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2B59FF] font-bold">JD</div>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[11px] font-bold text-gray-900">Anxiety Management</p>
                  <p className="text-[10px] font-bold text-emerald-500">75% Complete</p>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="w-3/4 h-full bg-[#2B59FF] rounded-full"></div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Next Session</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#2B59FF] shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs font-bold text-gray-900">Thursday, 12 May</p>
                    <p className="text-[10px] text-gray-400">10:30 AM (IST)</p>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="w-full h-12 bg-white text-[#2B59FF] border-2 border-[#2B59FF] rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-[#2B59FF] hover:text-white transition-all">
              Join Community
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-white overflow-x-hidden selection:bg-blue-100 selection:text-blue-900 font-sans">
      {/* Hero Section */}
      <section 
        className="relative w-full min-h-screen flex flex-col justify-center bg-cover bg-center bg-no-repeat pt-24 pb-32 md:pt-32 md:pb-40 lg:py-0"
        style={{ backgroundImage: "url('/hematters online couselling for men home page banner.png')" }}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 relative z-10">
          <div className="w-full lg:w-[60%] flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-block mb-4 md:mb-6">
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 tracking-tight">
                India&apos;s First <span className="text-[#2B59FF]">Men&apos;s Mental Health Gym</span>
              </p>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[72px] font-bold text-gray-900 leading-none md:leading-[0.95] tracking-tight !mb-6 md:!mb-10">
              Online Counselling <br className="hidden sm:block" />
              <span className="inline-block mt-1">for Men</span>
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl lg:max-w-lg xl:max-w-xl leading-relaxed mb-8 md:mb-10 font-medium">
              A dedicated online counselling platform where men can speak openly, understand 
              their emotions, and build the mental strength needed to manage stress, anxiety, 
              depression, relationship challenges, and life pressures with confidence.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 mb-10 md:mb-12 w-full sm:w-auto">
              <Link 
                href="/psychologists" 
                className="w-full sm:w-auto bg-[#2B59FF] text-white px-6 md:px-8 py-2.5 md:py-3 rounded-full text-sm md:text-base font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 uppercase tracking-wider text-center"
              >
                BOOK NOW
              </Link>
              <Link 
                href="/about" 
                className="text-gray-900 font-bold hover:text-blue-600 transition-colors text-sm md:text-base py-2"
              >
                know more about us
              </Link>
            </div>
          </div>
          <div className="hidden lg:block lg:w-[40%]"></div>
        </div>
      </section>

      {/* Specialised Online Therapy Section */}
      <section className="w-full bg-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6 flex flex-col items-center">
          <h2 className="text-4xl md:text-[56px] font-semibold text-gray-900 leading-[1.1] tracking-tight text-center">
            Specialised Online Therapy <br />
            <span className="italic font-bold block mt-4">for Men&apos;s Mental Health</span>
          </h2>
          <p className="text-[#757575] text-sm md:text-base max-w-[750px] text-center !mt-8 !mb-12 leading-relaxed font-medium">
            Our online therapy for men supports a wide range of mental health concerns. Our experienced psychologists 
            offer private support designed around the real challenges men face at work, in family life, and personally.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-2.5 md:gap-3 px-4">
            {therapyTags.map((tag, index) => (
              <div 
                key={index} 
                className={`${tag.color} px-5 py-2 md:px-6 md:py-2.5 rounded-full text-gray-800 text-xs md:text-[13px] font-bold transition-all hover:scale-105 cursor-default whitespace-nowrap`}
              >
                {tag.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full bg-white lg:h-screen lg:max-h-[1080px] flex flex-col justify-center py-12 md:py-20 lg:py-0 relative">
        <div className="max-w-[1340px] mx-auto px-6 md:px-12 w-full flex flex-col items-center h-full justify-center">
          <div className="flex flex-col items-center text-center mb-6 lg:mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-[#2B59FF] font-bold uppercase tracking-[0.2em] text-[10px] md:text-xs">Our Services</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-[48px] font-bold text-gray-900 tracking-tight leading-tight">
              Get the Support You Deserve.
            </h2>
          </div>
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 xl:gap-12 items-stretch max-h-fit">
            <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[510px] xl:h-[580px] rounded-[24px] md:rounded-[32px] overflow-hidden group shadow-sm border border-gray-100">
              <img src="/happy_man_services.png" alt="Happy man" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white flex items-center justify-center shrink-0 shadow-lg">
                    <Star className="w-5 h-5 md:w-6 md:h-6 text-gray-900 stroke-[1.2]" />
                  </div>
                  <p className="text-white font-medium text-sm md:text-base lg:text-[18px] leading-[1.3] tracking-tight max-w-[340px] md:max-w-[370px]">
                    15% improvement emotional well-being after 3 sessions.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
              {services.map((service, index) => (
                <div key={index} className="bg-[#D6E9FF] p-[1px] rounded-[18px] group transition-all">
                  <div className="bg-white p-2.5 rounded-[17px] h-full">
                    <div className="bg-gradient-to-b from-white to-[#EBF4FF] p-6 md:p-8 lg:p-6 xl:p-8 rounded-[15px] h-full flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute top-5 right-5 md:top-6 md:right-6">
                        <div className="w-7 h-7 md:w-9 md:h-9 rounded-full bg-[#2B59FF] flex items-center justify-center text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                          <ChevronRight className="w-5 h-5 md:w-6 md:h-6 stroke-[3] -rotate-45" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg md:text-xl xl:text-2xl font-bold text-gray-900 leading-tight mb-3 md:mb-4 pr-6 md:pr-8">{service.title}</h3>
                        <p className="text-gray-500 text-[11px] md:text-xs xl:text-sm leading-relaxed mb-6 md:mb-8 font-medium line-clamp-3">{service.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-auto gap-3 md:gap-4">
                        <span className="text-gray-500 font-bold text-[9px] md:text-[10px] xl:text-xs uppercase tracking-wider">{service.price}</span>
                        <Link href={service.link} className="bg-white text-black px-4 py-2 md:px-5 md:py-2.5 rounded-full text-[10px] md:text-[11px] xl:text-[12px] font-medium uppercase tracking-wider hover:bg-gray-50 transition-colors border border-gray-100 shadow-sm">Book Now</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experts Section */}
      <section className="w-full bg-white lg:h-screen lg:max-h-[1080px] flex flex-col py-12 md:py-20 lg:py-0 relative z-10 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full h-full flex flex-col items-center justify-start lg:justify-center lg:pt-12 xl:pt-16">
          
          <div className="flex flex-col items-center text-center mb-6 lg:mb-8 w-full">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-[#2B59FF] font-bold text-[10px] md:text-xs tracking-tight">Meet Our Experts</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl xl:text-[44px] font-bold text-gray-900 tracking-tight leading-[1.1] max-w-5xl">
              Experienced Counsellors and Therapists <br className="hidden md:block" />
              Specialising in Men&apos;s Mental Health
            </h2>
          </div>

          <div className="w-full relative bg-transparent flex flex-col items-center justify-center max-h-[85%] lg:max-h-[90%]">
            <div className="flex flex-col items-center mb-8 lg:mb-10">
              <p className="text-gray-600 text-sm md:text-[15px] font-medium text-center">
                Meet our qualified psychologists specializing in men&apos;s mental health and online counseling.
              </p>
            </div>

            <div className="relative flex items-center justify-center min-h-[440px] lg:min-h-[540px] w-full max-w-[1240px] mx-auto">
              <button onClick={prevExpert} className="absolute left-[-20px] lg:left-[-40px] z-40 w-10 h-10 rounded-full bg-[#2B59FF] text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all active:scale-95">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextExpert} className="absolute right-[-20px] lg:right-[-40px] z-40 w-10 h-10 rounded-full bg-[#2B59FF] text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all active:scale-95">
                <ChevronRight className="w-6 h-6" />
              </button>

              <div className="w-full flex justify-center items-center h-full relative">
                <div className="flex items-center justify-center w-full h-full relative">
                  {experts.map((expert, idx) => {
                    let diff = idx - expertIndex;
                    if (diff < -1) diff += experts.length;
                    if (diff > 1) diff -= experts.length;

                    const isVisible = diff >= -1 && diff <= 1;
                    const isCenter = diff === 0;

                    const gap = 40; 
                    const centerWidth = 360;
                    const sideWidth = 310;
                    const offset = (centerWidth/2 + sideWidth/2 + gap);

                    return (
                      <div 
                        key={idx}
                        className={`transition-all duration-700 ease-in-out shrink-0 bg-white rounded-[20px] border border-[#2B59FF]/30 shadow-sm flex flex-col overflow-hidden absolute
                          ${isVisible ? 'opacity-100 scale-100 translate-x-0' : 'opacity-0 scale-50 pointer-events-none'}
                          ${isCenter 
                            ? `w-[300px] md:w-[340px] lg:w-[${centerWidth}px] z-30 translate-x-0 h-[480px] lg:h-[520px]` 
                            : diff === -1
                              ? `w-[260px] md:w-[300px] lg:w-[${sideWidth}px] z-20 -translate-x-[calc(100%+${gap}px)] scale(0.9) translate-y-0 h-[440px] lg:h-[470px]`
                              : `w-[260px] md:w-[300px] lg:w-[${sideWidth}px] z-20 translate-x-[calc(100%+${gap}px)] scale(0.9) translate-y-0 h-[440px] lg:h-[470px]`
                          }`}
                        style={{
                          transform: isCenter 
                            ? 'translateX(0)' 
                            : diff === -1 
                              ? `translateX(-${offset}px) scale(0.9)` 
                              : `translateX(${offset}px) scale(0.9)`
                        }}
                      >
                        <div className="relative aspect-[1.15/1] w-full bg-gradient-to-b from-[#EBF4FF] to-white p-3 lg:p-4 pb-1 lg:pb-1 flex items-end justify-center shrink-0">
                          <img src={expert.image} alt={expert.name} className="w-full h-full object-cover rounded-xl" style={{ objectPosition: 'center top' }} />
                        </div>
                        <div className="p-4 lg:p-5 pt-2 lg:pt-3 flex-1 flex flex-col bg-white">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="text-[15px] md:text-[17px] font-bold text-gray-900 leading-tight">{expert.name}</h4>
                            <span className="text-[11px] md:text-[12px] font-semibold text-gray-400">{expert.experience}</span>
                          </div>
                          <p className="text-gray-500 text-[12px] md:text-[13px] font-medium leading-snug mb-3 max-w-[240px]">{expert.title}</p>
                          <div className="mt-auto flex flex-wrap gap-1.5">
                            {expert.languages.map((lang, idx) => (
                              <span key={idx} className="px-3.5 py-1.5 rounded-full border border-gray-200 text-gray-400 text-[10px] md:text-[11px] font-medium">{lang}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-10">
              {experts.map((_, idx) => (
                <button key={idx} onClick={() => setExpertIndex(idx)} className={`transition-all duration-300 ${expertIndex === idx ? 'w-8 h-1.5 bg-[#2B59FF] rounded-full' : 'w-1.5 h-1.5 bg-gray-200 rounded-full hover:bg-gray-300'}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="w-full bg-white py-20 md:py-32 flex flex-col items-center overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full flex flex-col items-center">
          
          <div className="flex flex-col items-center text-center mb-12 lg:mb-16 w-full">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-[#2B59FF] font-bold text-xs md:text-sm tracking-[0.1em] uppercase">How It Works</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-[56px] font-bold text-gray-900 tracking-tight leading-tight">
              We made it Easy, Simple & Confidential
            </h2>
          </div>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-3 relative">
            {howItWorks.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col group relative">
                  {/* Step Card Container */}
                  <div className="bg-[#f3f5f5] rounded-[20px] p-2.5 flex flex-col items-start transition-all hover:bg-[#e8ecec] relative h-full shadow-sm">
                    {/* Inner White Card - Image Container */}
                    <div className="w-full aspect-[3/2] bg-white rounded-[16px] mb-3 flex flex-col relative overflow-hidden shadow-sm border border-white">
                      <span className="text-white text-2xl lg:text-3xl font-black italic absolute top-4 left-5 z-20 drop-shadow-md">{step.id}</span>
                      <div className="w-full h-full flex items-center justify-center">
                        <img 
                          src={step.image} 
                          alt={step.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Step Text */}
                    <div className="mt-auto px-2 pb-2 w-full">
                      <h3 className="text-[17px] lg:text-xl font-bold text-gray-900 mb-1.5 leading-tight">{step.title}</h3>
                      <p className="text-gray-500 text-[11px] lg:text-[13px] leading-relaxed font-medium">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Connecting Arrows */}
                  {index < howItWorks.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 right-[-26px] -translate-y-1/2 items-center justify-center z-20 pointer-events-none">
                      <div className="w-11 h-11 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                        <ArrowRight className="w-6 h-6 text-[#2B59FF] stroke-[2.5]" />
                      </div>
                    </div>
                  )}
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Details Section */}
      <section className="w-full bg-white py-20 md:py-32 overflow-hidden">
        <div className="max-w-[1540px] mx-auto px-6 md:px-16 lg:px-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 items-center">
          
          {/* Left Side: Vertical Steps */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {flowSteps.map((step, index) => (
              <div 
                key={index}
                className={`flex items-start gap-5 p-6 rounded-[24px] transition-all duration-300 cursor-pointer border border-transparent
                  ${activeFlowStep === index ? 'bg-[#F0F4FF] shadow-xl shadow-blue-100/50 border-[#2B59FF]/10' : 'hover:bg-gray-50'}`}
                onClick={() => setActiveFlowStep(index)}
              >
                <div className={`w-10 h-10 shrink-0 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-300
                  ${activeFlowStep === index ? 'bg-[#2B59FF] text-white shadow-lg shadow-blue-200' : 'bg-gray-100 text-gray-400'}`}>
                  {step.id}
                </div>
                <div>
                  <h3 className={`text-lg md:text-xl font-bold mb-2 transition-colors duration-300
                    ${activeFlowStep === index ? 'text-[#2B59FF]' : 'text-gray-900'}`}>
                    {step.title}
                  </h3>
                  <p className="text-[#757575] text-sm md:text-base leading-relaxed max-w-[480px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Dynamic Mockup Illustration */}
          <div className="relative w-full max-w-[580px] mx-auto lg:mx-0">
            {/* Abstract Background Blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] aspect-square bg-gradient-to-tr from-blue-50/50 via-purple-50/30 to-blue-50/50 rounded-full blur-[80px] -z-10"></div>
            <div className="absolute top-[20%] right-[-10%] w-[60%] aspect-square bg-blue-100/40 rounded-full blur-[60px] -z-10 animate-pulse"></div>

            <div className="relative bg-white rounded-[40px] p-1.5 shadow-2xl shadow-blue-900/10 border border-gray-100">
              <div className="bg-[#F8F9FB] rounded-[36px] overflow-hidden border border-gray-100 min-h-[480px] relative">
                {/* Mockup Header - Stays Constant */}
                <div className="bg-white px-6 py-5 flex items-center justify-between border-b border-gray-100 relative z-20">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-[#2B59FF] flex items-center justify-center text-white">
                      <PlusIcon className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-gray-900 text-sm tracking-tight">HeMatters</span>
                  </div>
                  <div className="px-3 py-1 rounded-full border border-gray-100 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#2B59FF]" />
                    <span className="text-[11px] font-bold text-gray-600">Tomorrow</span>
                  </div>
                </div>

                {/* Dynamic Content Area */}
                <div key={activeFlowStep} className="relative z-10 h-full">
                  {renderMockupContent()}
                </div>
              </div>

              {/* Floating Time Picker - Only visible on specific steps */}
              {activeFlowStep === 0 && (
                <div className="absolute left-[-40px] top-[45%] bg-white rounded-2xl shadow-2xl shadow-blue-900/10 border border-gray-100 p-4 w-[160px] hidden md:block animate-in fade-in slide-in-from-left-4 duration-500">
                  <div className="space-y-2">
                    {['1:00pm', '1:15pm', '1:30pm', '1:45pm'].map((time, idx) => (
                      <div key={idx} className={`h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-colors
                        ${idx === 1 ? 'bg-[#F0F4FF] text-[#2B59FF] border border-[#2B59FF]/10' : 'bg-gray-50 text-gray-400'}`}>
                        {time}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner Section */}
      <section className="w-full bg-white pb-20 pt-2">
        <div className="max-w-[1280px] mx-auto px-6 relative">
          {/* Main Banner Container - Enhanced color version */}
          <div className="relative w-full rounded-[40px] bg-gradient-to-r from-blue-50 via-blue-50 to-blue-100 min-h-[160px] md:min-h-[200px] flex items-center overflow-visible z-0">
            {/* Content Container */}
            <div className="relative z-10 px-8 md:px-12 lg:px-16 py-8 w-full lg:w-[65%] flex flex-col items-start gap-8 md:gap-12">
              <h2 className="text-xl md:text-2xl lg:text-[32px] font-semibold text-gray-900 leading-tight tracking-tight">
                Take the First Step Toward Mental Strength <br className="hidden md:block" />
                Book your online session Now
              </h2>
              <Link 
                href="/psychologists" 
                className="inline-block px-8 py-3.5 rounded-full border border-blue-300 bg-white text-gray-900 font-bold text-sm hover:bg-blue-50 transition-all shadow-sm"
              >
                Talk to an expert
              </Link>
            </div>
          </div>

          {/* Expert Image - Even smaller top-only overflow */}
          <div className="absolute right-12 bottom-0 w-full lg:w-[28%] h-[105%] hidden lg:flex items-end justify-end pointer-events-none mix-blend-multiply z-20">
            <img 
              src="/expert_banner_cutout.png" 
              alt="Expert" 
              className="h-full w-auto object-contain object-bottom transform translate-y-0 scale-85 origin-bottom"
            />
          </div>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className="w-full bg-[#F8FAFF] py-24 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col items-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-gray-600 font-bold text-xs md:text-sm tracking-tight">Why Choose Us</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[48px] font-bold text-gray-900 tracking-tight leading-tight">
              You Deserve to Feel Mentally Strong
            </h2>
          </div>

          {/* Cards Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
            {[
              {
                title: "Specialising on Men",
                desc: "Focused on men's mental health, with a clear understanding of the pressures, expectations, and daily challenges men face."
              },
              {
                title: "Confidential & Secure",
                desc: "Your sessions are completely private and secure, so you can speak openly and honestly without fear or hesitation."
              },
              {
                title: "Certified Professionals",
                desc: "Our psychologists are trained, experienced, and committed to providing ethical and professional support that you deserve."
              },
              {
                title: "Flexible & Convenient",
                desc: "Book sessions at a time that fits your schedule and attend securely from wherever you feel comfortable."
              },
              {
                title: "Personalised Care",
                desc: "We understand every man's situation is different, so the support you receive is shaped around your needs and goals."
              },
              {
                title: "Proven Results",
                desc: "Practical guidance that helps you manage stress, think clearly, and move forward with strength and confidence."
              }
            ].map((card, idx) => (
              <div key={idx} className="bg-white rounded-[24px] border border-blue-100 p-8 flex flex-col relative group hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                <div className="absolute top-8 right-8 text-[#2B59FF]">
                  <ShieldCheckIcon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 pr-10">{card.title}</h3>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <Link 
            href="/psychologists" 
            className="bg-[#2B59FF] text-white px-10 py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 uppercase tracking-wider"
          >
            Get Started
          </Link>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="w-full bg-[#F9FAFB] py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col items-center">
          {/* Header */}
          <div className="flex flex-col items-center text-center mb-16">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#2B59FF]"></div>
              <span className="text-gray-600 font-bold text-xs md:text-sm tracking-tight uppercase">Testimonial</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-[48px] font-bold text-gray-900 tracking-tight leading-tight">
              What Our Clients Say
            </h2>
          </div>

            {/* Testimonials Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: "Varun Kumar Thapliyal",
                role: "CEO, Reliance AI",
                text: "Working with them has been a game changer for our organization. Their commitment to safeguarding our data and ensuring compliance has given us peace of mind. The team's expertise and proactive approach have not only enhanced our security posture but also built trust with our clients.",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&h=100&auto=format&fit=crop"
              },
              {
                name: "Rahul Mehta",
                role: "Founder, HealthFirst",
                text: "The dedicated support we received was exceptional. They understood our unique challenges as a startup and provided tailored mental health solutions for our team. The results in employee well-being and productivity were visible within just a few months.",
                image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?q=80&w=100&h=100&auto=format&fit=crop"
              },
              {
                name: "Amit Singh",
                role: "Director, TechVision",
                text: "I was impressed by the clinical expertise and the ease of booking. As a busy executive, I needed a platform that was efficient and confidential. They delivered on all fronts. The quality of psychologists is top-notch, and the sessions have been life-changing.",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&h=100&auto=format&fit=crop"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-[24px] border border-gray-100 p-8 flex flex-col group hover:border-[#2B59FF]/20 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300 min-h-fit">
                {/* Quote Icon - Part of the flow now */}
                <div className="text-[#2B59FF]/20 group-hover:text-[#2B59FF]/40 transition-colors mb-6">
                  <QuoteIcon className="w-10 h-10" />
                </div>
                
                {/* Testimonial Text */}
                <p className="text-gray-600 text-sm md:text-[15px] leading-relaxed mb-8 line-clamp-4">
                  &quot;{testimonial.text}&quot;
                </p>
                
                {/* Divider */}
                <div className="w-full h-px bg-gray-50 mb-8 mt-auto"></div>
                
                {/* Author Section */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-[13px] md:text-sm font-bold text-gray-900 leading-tight mb-0.5">{testimonial.name}</h4>
                    <p className="text-[10px] md:text-[11px] text-gray-500 font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Teaser Section */}
      <BlogTeaser />

      {/* FAQ Section */}
      <HomeFaq />
    </main>
  );
}

// Custom Quote Icon for testimonials
function QuoteIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 8.44772 14.017 9V12C14.017 12.5523 13.5693 13 13.017 13H11.017C10.4647 13 10.017 12.5523 10.017 12V9C10.017 7.34315 11.3601 6 13.017 6H19.017C20.6738 6 22.017 7.34315 22.017 9V15C22.017 16.6569 20.6738 18 19.017 18H16.017V21H14.017ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8C8.55228 16 9 15.5523 9 15V9C9 8.44772 8.55228 8 8 8H4C3.44772 8 3 8.44772 3 9V12C3 12.5523 2.55228 13 2 13H0V11C0 10.4477 0.447715 10 1 10H7V9C7 7.34315 5.65685 6 4 6H10C11.6569 6 13 7.34315 13 9V15C13 16.6569 11.6569 18 10 18H7V21H3Z" />
    </svg>
  );
}

// Custom Shield Check Icon for the cards
function ShieldCheckIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

// Simple icons for the mockup
function PlusIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  );
}

function ChevronDown({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"></path>
    </svg>
  );
}
