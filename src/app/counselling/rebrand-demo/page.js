"use client";

import CounselingIndividualHero from '@/components/CounselingIndividualHero';
import FeaturesStrip from '@/components/FeaturesStrip';
import HowItWorks from '@/components/HowItWorks';
import BlogTeaser from '@/components/BlogTeaser';
import UnderstandingSection from '@/components/UnderstandingSection';
import SymptomsSection from '@/components/SymptomsSection';
import TypesSection from '@/components/TypesSection';
import HowItHelpsSection from '@/components/HowItHelpsSection';
import ProcessSection from '@/components/ProcessSection';
import WhyChooseSection from '@/components/WhyChooseSection';
import BookingStepsSection from '@/components/BookingStepsSection';
import TherapyPlansSection from '@/components/TherapyPlansSection';
import ServiceTabsSection from '@/components/ServiceTabsSection';
import SpecialistsSection from '@/components/SpecialistsSection';
import CtaBanner from '@/components/CtaBanner';
import BenefitsSection from '@/components/BenefitsSection';
import TherapyTypesSplit from '@/components/TherapyTypesSplit';
import RelatedConditionsSection from '@/components/RelatedConditionsSection';
import Testimonials3DSection from '@/components/Testimonials3DSection';
import SimpleFaqSection from '@/components/SimpleFaqSection';
import ScrollToTop from '@/components/ScrollToTop';
import TherapistCarousel from '@/components/TherapistCarousel';
import Image from "next/image";

// Dummy data for redesign purposes
const DUMMY_SERVICE = {
  hero_title: "Online Counselling for Depression in Men to Help You Take Back Control",
  hero_subtext: "Depression in men can show up as stress, anger, or feeling low. Our online counseling provides professional depression treatment to help you regain control in a safe, private space.",
  hero_cta_text: "Start Your Journey",
  hero_image_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1200",
  hero_point_1: "Licensed Male-Focused Specialists",
  hero_point_2: "Confidential & Private Sessions",
  hero_point_3: "Evidence-Based Approaches",
  understanding_badge: "Understanding Depression",
  understanding_title: "What is Depression in men?",
  understanding_text: "Depression in men is a serious mental health condition that affects how a man thinks, feels, and functions in daily life. It is not limited to sadness alone. For many men, it often shows up as ongoing mental pressure, low drive, irritability, or a sense of feeling disconnected from themselves and their surroundings. These changes can gradually impact focus, decision-making, relationships, and overall quality of life.",
  understanding_text_2: "Because of social expectations, many men tend to suppress or overlook these experiences and try to push through on their own. However, depression is not something that simply fades with time. Without the right support, it can persist and deepen. Understanding these patterns early and addressing them with professional guidance can help men regain clarity, stability, and a stronger sense of control over their lives.",
  understanding_cards: [
    { title: "Mind", description: "Negative thoughts grow, focus drops, and decisions feel harder." },
    { title: "Emotions", description: "You feel irritable, numb, frustrated, or not like yourself." },
    { title: "Energy", description: "Energy stays low, sleep changes, and your body feels tired." },
    { title: "Life", description: "Work feels harder, relationships feel distant, and tasks feel heavy." }
  ],
  understanding_conclusion: "Depression in men is real, common, and treatable. With the right support and guidance, it is possible to regain clarity, strength, and control over your life.",
  understanding_cta_text: "Get Started",
  symptoms_badge: "Recognizing the Signs",
  symptoms_title: "Signs and Symptoms of Depression in Men.",
  symptoms_text: "Depression in men often shows up in simple, everyday ways. Recognizing these early signs can help you understand when it's time to seek support",
  symptoms_image_url: "https://images.unsplash.com/photo-1541198642398-356c3ce855dc?auto=format&fit=crop&q=80&w=800",
  symptoms_list: [
    { title: "Irritability", description: "Small things feel overwhelming, patience runs low, reactions feel sharper, anger shows up more than sadness." },
    { title: "Loss of Interest", description: "Hobbies feel dull, social plans feel draining, intimacy feels distant, motivation slowly fades without clear reason." },
    { title: "Low Energy", description: "Mornings feel heavy, tasks feel exhausting, body feels slow, drive to move forward feels reduced." },
    { title: "Sleep Changes", description: "Sleep becomes irregular, nights feel restless, waking feels harder, rest no longer feels refreshing." },
    { title: "Poor Focus", description: "Thoughts feel scattered, decisions feel stressful, concentration drops at work, mind feels crowded and tired." },
    { title: "Withdrawal", description: "Calls feel avoidable, messages stay unanswered, time alone increases, connection with others feels distant." }
  ],
  types_badge: "Why Choose Us",
  types_title: "Common Types of Depression, We Help You Manage",
  types_text: "Depression in men often goes unnoticed, showing up as stress, pressure, or emotional shutdown. Through our online counseling, we provide evidence-based depression treatment to help men understand and manage what they're facing.",
  types_list: [
    { title: "Major Depressive Disorder", description: "We help men to manage persistent sadness, low energy, sleep changes, and difficulty functioning in daily life." },
    { title: "Persistent Depressive Disorder", description: "We help men to cope with long-term low mood, low motivation, and reduced confidence that lasts months or years." },
    { title: "High-Functioning Depression", description: "We help men who appear successful but feel exhausted, empty, and disconnected inside." },
    { title: "Irritable Male Depression", description: "We help men manage frequent anger, frustration, and mood swings that hide deeper sadness." },
    { title: "Stress-Related Depression", description: "We help men to handle work pressure, financial stress, and relationship strain that lead to depressive feelings." },
    { title: "Situational Depression", description: "We help men to navigate major life changes like breakups, job loss, or grief with practical support." },
    { title: "Irritable Male Depression", description: "We help men manage frequent anger, frustration, and mood swings that hide deeper sadness." },
    { title: "Stress-Related Depression", description: "We help men to handle work pressure, financial stress, and relationship strain that lead to depressive feelings." },
    { title: "Situational Depression", description: "We help men to navigate major life changes like breakups, job loss, or grief with practical support." }
  ],
  types_cta_text: "Get Started",
  helps_badge: "Why Choose Us",
  helps_title: "How our depression counseling helps you",
  helps_text: "With our online depression counseling, men learn practical ways to manage stress, handle emotions better, and break negative thought patterns. Support offers a safe space to open up and move forward with clarity.",
  helps_cards: [
    { title: "Mind", description: "By managing your thoughts better, you think clearly and make better decisions." },
    { title: "Emotions", description: "By understanding your emotions better, you respond more calmly and clearly." },
    { title: "Energy", description: "By learning the right coping methods, you feel more steady and energy-efficient." },
    { title: "Life", description: "By building better habits, you handle routines with more ease and consistency." }
  ],
  helps_cta_text: "Get Started",
  process_badge: "Our Process",
  process_title: "How Depression Therapy Works",
  process_text: "Through structured, evidence-based depression therapy, we help you overcome low mood, loss of motivation, and negative thinking while rebuilding mental strength in a focused, supportive environment.",
  process_image_url: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=800",
  process_steps: [
    { title: "Start with a Safe Conversation", description: "Through structured, evidence-based depression therapy," },
    { title: "Understand Your Depression Triggers", description: "Through structured, evidence-based depression therapy," },
    { title: "Build Healthier Thought Patterns", description: "Through structured, evidence-based depression therapy," },
    { title: "Strengthen Emotional Resilience", description: "Through structured, evidence-based depression therapy," }
  ],
  process_therapist: {
    name: "Aswathy Raman",
    role: "Consultant Psychologist",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&auto=format&fit=crop",
    specialities: ["Anxiety Disorder", "Depression"],
    experience: "10+ Years",
    languages: ["English", "Hindi", "Malayalam"],
    bio: "IM Phil & PhD scholar and university topper, she specializes in individual therapy, relationship therapy, and complex disorders. With a holistic, evidence-based approach, she has led 20+ impactful workshops on mental health across communities."
  },
  process_cta_text: "Book A Session",
  why_badge: "Why Choose Us",
  why_title: "Why Choose HeMatters for Depression Treatment",
  why_text: "Therapy works best when you feel truly understood. That's why millions of men trust HeMatters for their mental health journey.",
  why_cards: [
    { title: "Evidence-Based Support", description: "Our counseling uses proven methods to help manage depression, emotions, and improve mental well-being.", highlight: "Proven Method" },
    { title: "Confidential & Secure", description: "Your sessions are fully private and protected with secure online systems, so you can speak openly without hesitation.", highlight: "End-to-end encryption" },
    { title: "Certified Professionals", description: "Work with qualified, experienced psychologists who specialise in evidence-based counselling and therapy for men.", highlight: "Licensed & trained experts" },
    { title: "Flexible & Convenient", description: "Book sessions at times that suit your schedule, including evenings and weekends, with flexible booking options.", highlight: "Easy online booking" },
    { title: "Affordable & Transparent", description: "Professional mental health support at clear, transparent pricing with no hidden costs, so you always know exactly what you're paying for.", highlight: "Sessions starting at ₹749" },
    { title: "Culturally Aware Support", description: "We understand the pressure men face from family, career demands, and everyday expectations and how heavy that can feel.", highlight: "Practical, real-world guidance" }
  ],
  banner_title: "What do you want to hear today?\nBook your online session Now",
  banner_subtext: "A space dedicated to your emotional well-being, guided by licensed professionals.",
  banner_cta_text: "BOOK NOW",
  banner_cta_link: "/psychologists",
  banner_image_url: "/expert_banner_cutout.png",
  bottom_banner_title: "Take the First Step Toward Mental Strength\nBook your online session Now",
  bottom_banner_subtext: "A space dedicated to your emotional well-being, guided by licensed professionals,",
  bottom_banner_cta_text: "BOOK A CONSULTATION",
  bottom_banner_cta_link: "/psychologists",
  bottom_banner_image_url: "/expert_banner_cutout.png",
  booking_badge: "Why Choose Us",
  booking_title: "How to Book Depression Counseling",
  booking_text: "Therapy works best when you feel truly understood. That's why millions of men trust HeMatters for their mental health journey.",
  booking_steps: [
    { title: "Register", description: "Tell us what you're going through using our secure intake form. You can be appointment-ready in under 5 minutes." },
    { title: "Meet Your Care Team", description: "Connect with a clinical intake specialist who will listen, understand your needs, and help build a care plan that fits your life." },
    { title: "Start Treatment", description: "Begin therapy or treatment with a licensed provider matched to your specific concerns and goals." },
    { title: "Continue Your Care", description: "Stay supported with ongoing follow-up from your care team, every step of the way." }
  ],
  booking_image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  plans_title: "Affordable Online Therapy Plans",
  plans_text: "We offer flexible and affordable online counseling to help men manage depression, and feel more in control of their daily life.",
  plans_list: [
    { title: "Counselling/ Psychotherapy", description: "One-on-one sessions to help you understand your thoughts, manage low mood, and regain control with a qualified psychologist.", price: "Starting from ₹749" },
    { title: "Psychiatric Support", description: "Get professional medical guidance when depression feels intense, with support to stabilize mood and improve daily functioning.", price: "Starting from ₹1699" },
    { title: "Package Sessions", description: "A set of guided sessions designed to help men build consistency, develop better coping, and move forward step by step.", price: "Starting from ₹2499" }
  ],
  service_tabs: [
    {
      tab_name: "Therapy",
      title: "Consultation",
      description: "Psychotherapy involves talking with a trained therapist to address emotional challenges and improve mental well-being through supportive conversation and coping strategies.",
      duration: "60 minutes",
      price_text: "Book a session, Starting from 749",
      button_text: "BOOK A SESSION",
      button_link: "/psychologists"
    },
    {
      tab_name: "Counselling",
      title: "Counselling Session",
      description: "Professional counseling to help you navigate life's challenges, reduce stress, and find clarity.",
      duration: "45 minutes",
      price_text: "Book a session, Starting from 599",
      button_text: "BOOK A SESSION",
      button_link: "/psychologists"
    },
    {
      tab_name: "Psychiatrist",
      title: "Psychiatric Evaluation",
      description: "Comprehensive medical evaluation and medication management for complex mental health conditions.",
      duration: "30 minutes",
      price_text: "Book a session, Starting from 1499",
      button_text: "BOOK A SESSION",
      button_link: "/psychologists"
    },
    {
      tab_name: "Couple",
      title: "Couples Therapy",
      description: "Work together with a specialized therapist to improve communication, resolve conflicts, and strengthen your relationship.",
      duration: "60 minutes",
      price_text: "Book a session, Starting from 1999",
      button_text: "BOOK A SESSION",
      button_link: "/psychologists"
    }
  ],
  specialists_badge: "Meet our depression specialists",
  specialists_title: "Experienced Indian counsellors and therapists are here to support men at HeMatters.",
  specialists_text: "Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured, evidence-based depression counselling.",
  specialists_list: [
    {
      name: "Aswathi Usha Raman",
      designation: "Chief Consultant Psychologist",
      image_url: "/expert_banner_cutout.png",
      experience: "8Yrs of Experience",
      price: "Starting from: ₹2299",
      bio: "M Phil & PhD scholar and university topper, specializes in individual, relationship & complex disorders.",
      expertise: ["Anxiety Disorder", "Depression", "Phobia"],
      languages: "English, Hindi, Tamil",
      next_availability: "Tomorrow (09:00) (10:00) (11:00)",
      profile_link: "/psychologists/aswathi",
      book_link: "/book"
    },
    {
      name: "Sreerag Babu",
      designation: "Clinical Psychologist",
      image_url: "/expert_banner_cutout.png",
      experience: "5Yrs of Experience",
      price: "Starting from: ₹1299",
      bio: "M Phil & PhD scholar and university topper, specializes in individual, relationship & complex disorders.",
      expertise: ["Anxiety Disorder", "Depression", "Phobia"],
      languages: "English, Hindi, Tamil",
      next_availability: "Tomorrow (09:00) (10:00) (11:00)",
      profile_link: "/psychologists/sreerag",
      book_link: "/book"
    },
    {
      name: "Aswathi Usha Raman",
      designation: "Chief Consultant Psychologist",
      image_url: "/expert_banner_cutout.png",
      experience: "8Yrs of Experience",
      price: "Starting from: ₹2299",
      bio: "M Phil & PhD scholar and university topper, specializes in individual, relationship & complex disorders.",
      expertise: ["Anxiety Disorder", "Depression", "Phobia"],
      languages: "English, Hindi, Tamil",
      next_availability: "Tomorrow (09:00) (10:00) (11:00)",
      profile_link: "/psychologists/aswathi",
      book_link: "/book"
    }
  ],
  testimonials_badge: "Testimonials",
  testimonials_title: "What people say about us.",
  testimonials_list: [
    {
      text: "Working with them has been a game changer for our organization. Their commitment to safeguarding our data and ensuring compliance has given us peace of mind. The team's expertise and proactive approach have not only enhanced our security posture but also built trust with our clients. Highly recommend their services!",
      author: "Varun Kumar Thapliyal",
      title: "CEO, Reliance AI",
      avatar: "/testimonialgirl.png"
    },
    {
      text: "The therapy sessions were completely tailored to my needs. It felt like they truly understood what I was going through. Their compassionate approach helped me overcome a very dark period in my life. I can't thank them enough for their support.",
      author: "Arjun Mehta",
      title: "Software Engineer",
      avatar: "/testimonial5.PNG"
    },
    {
      text: "An absolutely stellar experience. The platform made it so easy to find a qualified professional who fit my schedule. The video sessions are smooth and the entire process is secure and confidential. Highly recommended for anyone seeking help.",
      author: "David Park",
      title: "Creative Director",
      avatar: "/TESTIMONIALS 4.webp"
    }
  ],
  conditions_badge: "Related Conditions",
  conditions_title: "Conditions Malayalees need attention when they have stress in men.",
  conditions_list: [
    {
      title: "Anxiety in Men",
      description: "Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured, evidence-based depression counselling. Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured,",
      link_text: "View More",
      link_url: "#"
    },
    {
      title: "Anxiety in Men",
      description: "Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured, evidence-based depression counselling. Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured,",
      link_text: "View More",
      link_url: "#"
    },
    {
      title: "Anxiety in Men",
      description: "Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured, evidence-based depression counselling. Work one-on-one with experienced therapists who help you overcome low mood, negative thinking, and loss of motivation through structured,",
      link_text: "View More",
      link_url: "#"
    }
  ],
  therapists_heading: "Expert Psychologists Specializing in Men's Wellness",
  benefits_title: "Why Men Choose HeMatters",
  benefits: [
    { title: "Judgement-Free Space", description: "Talk openly about challenges without fear of being misunderstood or labeled." },
    { title: "Action-Oriented Tools", description: "Practical strategies to manage anger, anxiety, and work-life stress effectively." },
    { title: "Flexible Scheduling", description: "Online sessions that fit into your busy professional and personal life." }
  ],
  benefits_image_url: "https://images.unsplash.com/photo-1490191970014-8246e7a7c1c2?auto=format&fit=crop&q=80&w=800",
  types_title: "Specialized Therapy for Every Stage",
  types: [
    { title: "Anxiety & Stress Management", description: "Learn to navigate the weight of expectations and daily pressures." },
    { title: "Relationship & Family Support", description: "Improve communication and deepen connections with those who matter most." },
    { title: "Workplace Performance", description: "Optimise your mental clarity and leadership potential through targeted coaching." }
  ],
  right_image_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=900",
  videos_heading: "Hear from Our Experts",
  videos_subheading: "Short insights into men's mental health and how therapy works.",
  videos: [
    { title: "Breaking the Stigma", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumbnailUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
    { title: "Managing Work Stress", url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", thumbnailUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600" }
  ],
  info_cards: [
    { title: "Is it Confidential?", description: "Yes, all sessions are strictly private and follow the highest ethical standards of confidentiality." },
    { title: "What is the Cost?", description: "Our sessions start from ₹799. We offer flexible packages to suit your long-term goals." }
  ],
  reviews: [
    { name: "Arjun K.", text: "The sessions helped me manage my work anxiety in a way I didn't think was possible. Highly recommended.", rating: 5, avatarUrl: "https://i.pravatar.cc/150?u=arjun" },
    { name: "Rahul S.", text: "Finally, a platform that understands the specific pressures men face today. The psychologist was brilliant.", rating: 5, avatarUrl: "https://i.pravatar.cc/150?u=rahul" }
  ],
  faqs: [
    { question: "Why do men hide depression?", answer: "Many men hide depression due to societal expectations that they should be 'strong' and emotionally stoic. They might fear judgment, being perceived as weak, or feel they must handle problems alone." },
    { question: "What are the early signs of depression in men?", answer: "Early signs often include irritability, anger, increased substance use, working excessively, losing interest in hobbies, and physical symptoms like headaches or digestive issues." },
    { question: "Is online therapy effective for depression?", answer: "Yes. Numerous studies show that online therapy is just as effective as in-person therapy for treating depression, offering added convenience and privacy." },
    { question: "Can depression be treated without medication?", answer: "Yes, mild to moderate depression can often be treated effectively with therapy alone, such as Cognitive Behavioral Therapy (CBT). Medication is an option but not always required." },
    { question: "How long does depression treatment take?", answer: "Treatment duration varies. Some see improvement in a few weeks, while others may need several months or more. Your therapist will work with you to track progress." },
    { question: "Why is depression different in men?", answer: "Men may experience and express depression differently, often showing anger, aggression, or engaging in risky behaviors rather than the typical sadness or crying." }
  ],
  left_image_url: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=600"
};

const DUMMY_THERAPISTS = [
  { name: "Dr. Sameer Khan", designation: "Clinical Psychologist", experience_years: 12, price: 1200, area_of_expertise: ["Anxiety", "Stress"], cover_image_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" },
  { name: "Prateek Sharma", designation: "Counseling Psychologist", experience_years: 8, price: 999, area_of_expertise: ["Relationships", "Work-Life"], cover_image_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
  { name: "Amit Verma", designation: "Men's Wellness Coach", experience_years: 15, price: 1500, area_of_expertise: ["Leadership", "Focus"], cover_image_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" }
];

export default function RebrandDemoPage() {
  return (
    <div className="bg-white">
      <ScrollToTop />
      
      {/* 1. Hero Section */}
      <CounselingIndividualHero 
        cmsData={{
          title: DUMMY_SERVICE.hero_title,
          subtext: DUMMY_SERVICE.hero_subtext,
          ctaText: DUMMY_SERVICE.hero_cta_text,
          imageUrl: DUMMY_SERVICE.hero_image_url,
          stats: [
            { value: '4.9', label: 'Client Rating', icon: '⭐' },
            { value: '15+', label: 'Qualified Psychologists' },
            { value: '99%', label: 'Client Satisfaction' },
            { value: '100%', label: 'Private & Confidential' }
          ]
        }}
      />

      {/* 2. Trust Strip */}
      <FeaturesStrip />

      {/* 2.5 Understanding Section */}
      <UnderstandingSection 
        cmsData={{
          understanding_badge: DUMMY_SERVICE.understanding_badge,
          understanding_title: DUMMY_SERVICE.understanding_title,
          understanding_text: DUMMY_SERVICE.understanding_text,
          understanding_text_2: DUMMY_SERVICE.understanding_text_2,
          understanding_cards: DUMMY_SERVICE.understanding_cards,
          understanding_conclusion: DUMMY_SERVICE.understanding_conclusion,
          understanding_cta_text: DUMMY_SERVICE.understanding_cta_text
        }}
      />

      {/* 2.75 Symptoms Section */}
      <SymptomsSection 
        cmsData={{
          symptoms_badge: DUMMY_SERVICE.symptoms_badge,
          symptoms_title: DUMMY_SERVICE.symptoms_title,
          symptoms_text: DUMMY_SERVICE.symptoms_text,
          symptoms_image_url: DUMMY_SERVICE.symptoms_image_url,
          symptoms_list: DUMMY_SERVICE.symptoms_list
        }}
      />

      {/* 2.85 CTA Banner */}
      <CtaBanner 
        cmsData={{
          banner_title: DUMMY_SERVICE.banner_title,
          banner_subtext: DUMMY_SERVICE.banner_subtext,
          banner_cta_text: DUMMY_SERVICE.banner_cta_text,
          banner_cta_link: DUMMY_SERVICE.banner_cta_link,
          banner_image_url: DUMMY_SERVICE.banner_image_url
        }}
      />

      {/* 2.8 Types Section */}
      <TypesSection 
        cmsData={{
          types_badge: DUMMY_SERVICE.types_badge,
          types_title: DUMMY_SERVICE.types_title,
          types_text: DUMMY_SERVICE.types_text,
          types_list: DUMMY_SERVICE.types_list,
          types_cta_text: DUMMY_SERVICE.types_cta_text
        }}
      />

      {/* 2.82 How It Helps Section */}
      <HowItHelpsSection 
        cmsData={{
          helps_badge: DUMMY_SERVICE.helps_badge,
          helps_title: DUMMY_SERVICE.helps_title,
          helps_text: DUMMY_SERVICE.helps_text,
          helps_cards: DUMMY_SERVICE.helps_cards,
          helps_cta_text: DUMMY_SERVICE.helps_cta_text
        }}
      />

      {/* 2.83 Process Section */}
      <ProcessSection 
        cmsData={{
          process_badge: DUMMY_SERVICE.process_badge,
          process_title: DUMMY_SERVICE.process_title,
          process_text: DUMMY_SERVICE.process_text,
          process_image_url: DUMMY_SERVICE.process_image_url,
          process_steps: DUMMY_SERVICE.process_steps,
          process_therapist: DUMMY_SERVICE.process_therapist,
          process_cta_text: DUMMY_SERVICE.process_cta_text
        }}
      />

      {/* 2.84 Why Choose Section */}
      <WhyChooseSection 
        cmsData={{
          why_badge: DUMMY_SERVICE.why_badge,
          why_title: DUMMY_SERVICE.why_title,
          why_text: DUMMY_SERVICE.why_text,
          why_cards: DUMMY_SERVICE.why_cards
        }}
      />

      {/* 2.86 Bottom CTA Banner */}
      <CtaBanner 
        cmsData={{
          banner_title: DUMMY_SERVICE.bottom_banner_title,
          banner_subtext: DUMMY_SERVICE.bottom_banner_subtext,
          banner_cta_text: DUMMY_SERVICE.bottom_banner_cta_text,
          banner_cta_link: DUMMY_SERVICE.bottom_banner_cta_link,
          banner_image_url: DUMMY_SERVICE.bottom_banner_image_url
        }}
      />

      {/* 2.87 Booking Steps Section */}
      <BookingStepsSection 
        cmsData={{
          booking_badge: DUMMY_SERVICE.booking_badge,
          booking_title: DUMMY_SERVICE.booking_title,
          booking_text: DUMMY_SERVICE.booking_text,
          booking_steps: DUMMY_SERVICE.booking_steps,
          booking_image_url: DUMMY_SERVICE.booking_image_url
        }}
      />

      {/* 2.88 Therapy Plans Section */}
      <TherapyPlansSection 
        cmsData={{
          plans_title: DUMMY_SERVICE.plans_title,
          plans_text: DUMMY_SERVICE.plans_text,
          plans_list: DUMMY_SERVICE.plans_list
        }}
      />

      {/* 2.89 Service Tabs Section */}
      <ServiceTabsSection 
        cmsData={{
          service_tabs: DUMMY_SERVICE.service_tabs
        }}
      />

      {/* 3. Specialists Section */}
      <SpecialistsSection 
        cmsData={{
          specialists_badge: DUMMY_SERVICE.specialists_badge,
          specialists_title: DUMMY_SERVICE.specialists_title,
          specialists_text: DUMMY_SERVICE.specialists_text,
          specialists_list: DUMMY_SERVICE.specialists_list
        }}
      />

      {/* 3.1 Reviews / Testimonials 3D */}
      <div className="mt-8 md:mt-16">
        <Testimonials3DSection 
          cmsData={{
            testimonials_badge: DUMMY_SERVICE.testimonials_badge,
            testimonials_title: DUMMY_SERVICE.testimonials_title,
            testimonials_list: DUMMY_SERVICE.testimonials_list
          }}
        />
      </div>

      {/* 3.2 Related Conditions */}
      <RelatedConditionsSection 
        cmsData={{
          conditions_badge: DUMMY_SERVICE.conditions_badge,
          conditions_title: DUMMY_SERVICE.conditions_title,
          conditions_list: DUMMY_SERVICE.conditions_list
        }}
      />

      {/* 4. Blog Teaser */}
      <div className="mt-24 md:mt-32">
        <BlogTeaser />
      </div>

      {/* 11. FAQ Section */}
      <SimpleFaqSection 
        cmsData={{
          faqs: DUMMY_SERVICE.faqs
        }}
      />
    </div>
  );
}
