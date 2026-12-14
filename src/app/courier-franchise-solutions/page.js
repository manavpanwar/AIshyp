"use client";

import React from "react";
import HeroSection from "@/components/franchise/HeroSection";
import SolutionsSection from "@/components/franchise/SolutionsSection";
import WorkflowSection from "@/components/franchise/WorkflowSection";
import FranchiseBenefitsSection from "@/components/franchise/FranchiseBenefitsSection";
import ConnectedExperienceSection from "@/components/franchise/ConnectedExperienceSection";
import KeyBenefitsSection from "@/components/franchise/KeyBenefitsSection";
import FinalCtaSection from "@/components/franchise/FinalCtaSection";
import { getBreadcrumbSchema } from "@/lib/seo";

export default function CourierFranchiseSolutionsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Features & Solutions", item: "/features" },
    { name: "Courier Franchise Solutions", item: "/courier-franchise-solutions" },
  ]);

  return (
    <main className="w-full bg-white text-slate-900 font-sans selection:bg-[#D8331F] selection:text-white">
      {/* Structured SEO Schema Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Section 1: Hero Banner */}
      <HeroSection />

      {/* Section 2: Core Solutions (Web & Mobile) */}
      <SolutionsSection />

      {/* Section 3: Operational Workflow */}
      <WorkflowSection />

      <FranchiseBenefitsSection />

      <ConnectedExperienceSection />

      <KeyBenefitsSection />

      <FinalCtaSection />
    </main>
  );
}
