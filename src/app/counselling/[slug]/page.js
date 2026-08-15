import HeroSection from '@/components/HeroSection';
import CounselingIndividualHero from '@/components/CounselingIndividualHero';
import FeaturesStrip from '@/components/FeaturesStrip';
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
import BlogTeaser from '@/components/BlogTeaser';
import Testimonials3DSection from '@/components/Testimonials3DSection';
import RelatedConditionsSection from '@/components/RelatedConditionsSection';
import SimpleFaqSection from '@/components/SimpleFaqSection';
import CounsellingNotFound from '@/components/CounsellingNotFound';
import ScrollToTop from '@/components/ScrollToTop';
import TherapistCarousel from '@/components/TherapistCarousel';
import { normalizeImageUrl, normalizeImageUrlWithSize } from '@/utils/urlNormalizer';
import Image from "next/image";

// Force dynamic rendering and disable caching so edits reflect immediately
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const dynamicParams = true;
export const fetchCache = 'force-no-store';
export const runtime = 'nodejs';

const EXCLUDED = new Set([
  'assessments',
  'better-parenting',
  'resources'
]);

// Fallback metadata for when API fails
const FALLBACK_META = {
  'depression': {
    title: 'Depression Counseling - HeMatters',
    description: 'Compassionate, evidence-based counseling to support clients experiencing depression.'
  },
  'anxiety-sadness': {
    title: 'Anxiety, Sadness or Low mood - HeMatters',
    description: 'Professional support for clients experiencing anxiety, sadness, or low mood.'
  },
};

export async function generateMetadata({ params, searchParams }) {
  const { slug } = await params;
  const isPreview = searchParams?.preview === '1' || searchParams?.preview === 'true';
  
    try {
    // Try to fetch from API for dynamic metadata
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
    const timestamp = Date.now();
    const previewSuffix = isPreview ? '&preview=1' : '';
    const response = await fetch(`${baseUrl}/api/counselling/${slug}?t=${timestamp}${previewSuffix}`, {
      cache: 'no-store'
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data?.success) {
        const service = data.data || data.message;
        if (service && typeof service === 'object' && !Array.isArray(service)) {
          const title =
            service.seo_title ||
            service.hero_title ||
            `${slug?.replace(/[-_]/g, ' ')} - HeMatters`;
          const description =
            service.seo_description ||
            service.hero_subtext ||
            'Specialized counseling services for clients and families.';
          // Always use favicon.png for social sharing (as per requirements)
          const ogImage = 'https://www.little.care/favicon.png';

          return {
            title,
            description,
            openGraph: {
              title,
              description,
              type: 'website',
              siteName: 'HeMatters',
              url: `https://www.little.care/counselling/${slug}`,
              images: [
                {
                  url: ogImage,
                  width: 1200,
                  height: 630,
                  alt: 'HeMatters logo',
                },
              ],
            },
            twitter: {
              card: 'summary_large_image',
              title,
              description,
              images: [ogImage],
            },
            alternates: {
              canonical: `https://www.little.care/counselling/${slug}`,
            },
          };
        }
      }
    }
  } catch (error) {
    console.error('Error fetching metadata (non-critical):', error);
    // Fall through to static metadata
  }
  
  // Fallback to static metadata if API fails
  const meta = FALLBACK_META[slug] || {
    title: `${slug?.replace(/[-_]/g, ' ') || 'Counseling'} - HeMatters`,
    description: 'Specialized counseling services for clients and families.'
  };
  return meta;
}

const removeAssessmentSpecialist = (docs = []) => {
  const assessmentEmail = (process.env.NEXT_PUBLIC_FREE_ASSESSMENT_PSYCHOLOGIST_EMAIL || 'assessment.koott@gmail.com').toLowerCase();
  const filtered = docs.filter(doc => (doc?.email || '').toLowerCase() !== assessmentEmail);
  return filtered.length > 0 ? filtered : docs;
};

async function fetchCounsellingService(slug, { preview = false } = {}) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';
    const timestamp = Date.now();
    const previewSuffix = preview ? '&preview=1' : '';
    const response = await fetch(`${baseUrl}/api/counselling/${slug}?t=${timestamp}${previewSuffix}`, {
      cache: 'no-store'
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data?.success) {
        const service = data.data || data.message;
        if (service && typeof service === 'object' && !Array.isArray(service)) {
          return service;
        }
      }
    }
  } catch (error) {
    console.error('Error fetching counselling service:', error);
  }
  
  return null;
}



async function fetchPublicTherapists(limit = 6) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
    const response = await fetch(`${baseUrl}/api/public/psychologists`, {
      cache: 'no-store'
    });

    if (response.ok) {
      const data = await response.json();
      const psychologists = data?.data?.psychologists || data?.message?.psychologists || data?.psychologists || [];
      if (Array.isArray(psychologists)) {
        const sanitized = removeAssessmentSpecialist(psychologists);
        return sanitized.slice(0, limit);
      }
    }
  } catch (error) {
    console.error('Error fetching public psychologists:', error);
  }

  return [];
}

export default async function CounsellingDynamicPage({ params, searchParams }) {
  const { slug } = await params;
  const isPreview = searchParams?.preview === '1' || searchParams?.preview === 'true';

  // Guard for excluded roots if accessed directly
  if (EXCLUDED.has(slug)) {
    return (
      <div className="px-6 py-16 text-center">
        <h3 className="text-2xl font-medium">Section coming soon</h3>
        <p className="mt-2 text-gray-600">Please choose a specific counseling topic from the menu.</p>
      </div>
    );
  }

  // Try to fetch from CMS
  const serviceData = await fetchCounsellingService(slug, { preview: isPreview });
  
  if (!serviceData) {
    return <CounsellingNotFound slug={slug} />;
  }

  // Fetch therapists (6 cards)
  const therapists = await fetchPublicTherapists(6);
  const displayTherapists = removeAssessmentSpecialist(therapists);

  // Render with CMS data - with safe fallbacks
  return (
    <div>
      <ScrollToTop />
      <CounselingIndividualHero 
        cmsData={{
          title: serviceData.hero_title || 'Counseling',
          subtext: serviceData.hero_subtext || '',
          ctaText: serviceData.hero_cta_text || 'BOOK NOW',
          imageUrl: normalizeImageUrlWithSize(serviceData.hero_image_url || '', 1200, 80),
          stats: [
            { value: serviceData.hero_stat_1_value || '4.9', label: serviceData.hero_stat_1_label || 'Client Rating', icon: '⭐' },
            { value: serviceData.hero_stat_2_value || '15+', label: serviceData.hero_stat_2_label || 'Qualified Psychologists' },
            { value: serviceData.hero_stat_3_value || '99%', label: serviceData.hero_stat_3_label || 'Client Satisfaction' },
            { value: serviceData.hero_stat_4_value || '100%', label: serviceData.hero_stat_4_label || 'Private & Confidential' }
          ]
        }}
      />
      <FeaturesStrip />
      <UnderstandingSection cmsData={serviceData} />
      <SymptomsSection cmsData={serviceData} />
      <CtaBanner cmsData={serviceData} />
      <TypesSection cmsData={serviceData} />
      <HowItHelpsSection cmsData={serviceData} />
      <ProcessSection cmsData={serviceData} />
      <WhyChooseSection cmsData={serviceData} />
      <CtaBanner 
        cmsData={{
          banner_title: serviceData?.bottom_banner_title,
          banner_subtext: serviceData?.bottom_banner_subtext,
          banner_cta_text: serviceData?.bottom_banner_cta_text,
          banner_cta_link: serviceData?.bottom_banner_cta_link,
          banner_image_url: serviceData?.bottom_banner_image_url
        }} 
      />
      <BookingStepsSection cmsData={serviceData} />
      <TherapyPlansSection cmsData={serviceData} />
      <ServiceTabsSection cmsData={serviceData} />
      <SpecialistsSection cmsData={serviceData} />

      {/* 9. Reviews / Testimonials */}
      <Testimonials3DSection cmsData={{
        testimonials_badge: serviceData?.testimonials_badge,
        testimonials_title: serviceData?.testimonials_title,
        testimonials_list: serviceData?.testimonials_list
      }} />

      {/* 9.5 Related Conditions */}
      <RelatedConditionsSection cmsData={{
        conditions_badge: serviceData?.conditions_badge,
        conditions_title: serviceData?.conditions_title,
        conditions_list: serviceData?.conditions_list
      }} />

      <div className="mt-12 md:mt-16">
        <BlogTeaser />
      </div>
      <div className="mt-12 md:mt-16">
        <SimpleFaqSection 
          cmsData={{
            faqs: serviceData.faqs || []
          }}
        />
      </div>
    </div>
  );
}
