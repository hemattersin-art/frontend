"use client";

import Image from "next/image";
import styles from "./CounselingIndividualHero.module.css";
import { useState } from "react";
import GuideModal from "@/components/GuideModal";

export default function CounselingIndividualHero({ cmsData }) {
  const [showGuide, setShowGuide] = useState(false);

  const handleHowItWorksClick = () => {
    const howItWorksSection = document.getElementById("how-it-works");
    if (howItWorksSection) {
      howItWorksSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Default stats as fallback if not in CMS
  const stats = cmsData?.stats || [
    { value: "4.9", label: "Client Rating", icon: "⭐" },
    { value: "15+", label: "Qualified Psychologists", icon: null },
    { value: "99%", label: "Client Satisfaction", icon: null },
    { value: "100%", label: "Private & Confidential", icon: null },
  ];

  return (
    <div className={styles.heroContainer}>
      <div className={styles.heroContent}>
        {/* Left Column */}
        <div className={styles.leftCol}>
          {/* Badge */}
          <div className={styles.badge}>
            <Image 
              src="/India’s First.png"
              alt="India's First Men's Mental Health Gym"
              width={350}
              height={110}
              style={{ objectFit: 'contain', width: 'auto', height: '110px' }}
              priority
            />
          </div>

          <h1 className={styles.title}>
            {cmsData?.title || "Online Counselling for Men"}
          </h1>

          <p className={styles.description}>
            {cmsData?.subtext || "Professional depression treatment to help you regain control in a safe, private space."}
          </p>

          <div className={styles.ctaGroup}>
            <button 
              className={styles.bookBtn}
              onClick={() => setShowGuide(true)}
            >
              {cmsData?.ctaText || "BOOK NOW"}
            </button>
            <a 
              className={styles.howItWorks}
              onClick={handleHowItWorksClick}
            >
              see how it works
            </a>
          </div>

          {/* Social Proof Bar */}
          <div className={styles.statsBar}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statItem}>
                <div className={styles.statValue}>
                  {stat.value}
                  {stat.icon && <span className={styles.statIcon}>{stat.icon}</span>}
                </div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.rightCol}>
          <div className={styles.glowEffect}></div>
          <div className={styles.imageWrapper}>
            <Image
              src={cmsData?.imageUrl || "/happy_man_services.png"}
              alt={cmsData?.title || "Counseling Session"}
              fill
              className={styles.mainImage}
              priority
            />
          </div>
        </div>
      </div>

      {showGuide && (
        <GuideModal open={showGuide} onClose={() => setShowGuide(false)} />
      )}
    </div>
  );
}
