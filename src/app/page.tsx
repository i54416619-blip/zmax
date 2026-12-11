'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TrustStrip from '@/components/TrustStrip';
import WorkShowcase from '@/components/WorkShowcase';
import PricingSection from '@/components/PricingSection';
import ProcessSection from '@/components/ProcessSection';
import LeadFormSection from '@/components/LeadFormSection';
import Footer from '@/components/Footer';
import { PLAN_OPTIONS } from '@/data/landingData';

export default function HomePage() {
  const [selectedPlan, setSelectedPlan] = useState<string>(PLAN_OPTIONS[0].value);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TrustStrip />
        <WorkShowcase />
        <PricingSection onSelectPlan={setSelectedPlan} />
        <ProcessSection />
        <LeadFormSection selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
      </main>
      <Footer />
    </div>
  );
}
