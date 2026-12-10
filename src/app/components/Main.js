"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import CleanHeroSection from "../../components/landing/CleanHeroSection";
import HeroSection from "../../components/landing/HeroSection";
import GameChangersSection from "../../components/landing/GameChangersSection";
import BuildVsAIShypSection from "../../components/landing/BuildVsAIShypSection";
import BusinessAdvantageSection from "../../components/landing/BusinessAdvantageSection";
import RevenueCalculatorSection from "../../components/landing/RevenueCalculatorSection";
import LaunchStepsSection from "../../components/landing/LaunchStepsSection";
import LogisticsNetworkSection from "../../components/landing/LogisticsNetworkSection";
import RateStripSection from "../../components/landing/RateStripSection";
import WhiteLabelGuideSection from "../../components/landing/WhiteLabelGuideSection";
import ClosingCTASection from "../../components/landing/ClosingCTASection";
import FAQ from "../../components/FAQ";
import { buildFaqSchema, faqItems } from "../../data/faq";
import CustomerFeedback from "@/components/landing/customerfeedback";

const MobileLanding = dynamic(() => import("../../components/landing/MobileLanding"));

export default function Main() {
  const homeFaqSchema = buildFaqSchema(faqItems);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const sectionRevealVariant = {
    hidden: { opacity: 0, y: 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <main className="w-full min-h-screen bg-white text-slate-900 overflow-x-hidden ">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {isMobile ? (
        <MobileLanding />
      ) : (
        <>
          {/* Section 1: Clean Minimalist Hero Landing Screen */}
          <CleanHeroSection />

          {/* Section 2: Detailed Platform Overview & Live Dashboard Console */}
          <HeroSection />

          {/* Below-the-fold sections */}
          <GameChangersSection />

          <BuildVsAIShypSection />

          <BusinessAdvantageSection />

          <RevenueCalculatorSection />

          <LaunchStepsSection />

          <LogisticsNetworkSection />

          <CustomerFeedback />

          <RateStripSection />

          <WhiteLabelGuideSection />

          <section className="relative py-10 sm:py-12 md:py-14 px-4 sm:px-8 lg:px-12 border-t border-slate-200 bg-[#F4F6F9]">
            <FAQ items={faqItems} maxItems={4} showExploreMore={true} showCta={false} />
          </section>

          <ClosingCTASection />
        </>
      )}
    </main>
  );
}