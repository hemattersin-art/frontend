import React from 'react';

// Default metadata for therapist profile page
// Note: Dynamic metadata based on ?doctor= query param will be handled client-side
// since Next.js layouts don't have access to searchParams
export const metadata = {
  title: "Psychologist Profile | HeMatters",
  description:
    "View details of a HeMatters psychologist, including experience, specialization, and available online counseling slots.",
  openGraph: {
    title: "Psychologist Profile | HeMatters",
    description:
      "View details of a HeMatters psychologist, including experience, specialization, and available online counseling slots.",
    type: "profile",
    url: "https://www.little.care/therapist-profile",
    images: [
      {
        url: "https://www.little.care/favicon.png",
        width: 1200,
        height: 630,
        alt: "HeMatters logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Psychologist Profile | HeMatters",
    description:
      "View details of a HeMatters psychologist, including experience, specialization, and available online counseling slots.",
    images: ["https://www.little.care/favicon.png"],
  },
  alternates: {
    canonical: "https://www.little.care/therapist-profile",
  },
};

export default function TherapistProfileLayout({ children }) {
  return children;
}
