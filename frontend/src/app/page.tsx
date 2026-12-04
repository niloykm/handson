"use client";
import React from "react";
import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import HeroSection from "../components/home/HeroSection";
import ImpactTicker from "../components/home/ImpactTicker";
import HowItWorksSection from "../components/home/HowItWorksSection";
import CoreModulesBento from "../components/home/CoreModulesBento";
import OnboardingCTA from "../components/home/OnboardingCTA";
import FeaturedEvents from "../components/home/FeaturedEvents";
import CommunityRequests from "../components/home/CommunityRequests";
import { ArrowRight, Calendar, HeartHandshake } from "lucide-react";

export default function Home() {
  return (
    <PageWrapper>
      <main className="min-h-screen text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-950">
        {/* 1. Hero Section + Live Upcoming Event Preview */}
        <HeroSection />

        {/* 2. Live Community Activity Ticker */}
        <ImpactTicker />

        {/* 3. How HandsOn Works */}
        <HowItWorksSection />

        {/* 4. Core Capabilities Bento */}
        <CoreModulesBento />

        {/* 5. Featured Volunteer Events */}
        <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-200 dark:border-zinc-800">
                  <Calendar className="w-4 h-4 stroke-[1.5] text-emerald-500" />
                  <span>UPCOMING INITIATIVES</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
                  Join active volunteer initiatives.
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-1.5 leading-relaxed">
                  Reserve your seat in local cleanups, mentoring workshops, food drives, and neighborhood clinics with verified attendance tracking.
                </p>
              </div>

              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors duration-150 ease-out"
              >
                <span>Browse all events</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>

            <FeaturedEvents />
          </div>
        </section>

        {/* 6. Neighborhood Mutual Aid Preview */}
        <section className="py-14 lg:py-18 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-200/60 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-300/60 dark:border-zinc-700/60">
                  <HeartHandshake className="w-4 h-4 stroke-[1.5] text-emerald-500" />
                  <span>NEIGHBORHOOD MUTUAL AID</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
                  Respond to local help requests.
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-1.5 leading-relaxed">
                  Offer direct support to neighbors requesting urgent assistance, tutoring, or logistics help in your area.
                </p>
              </div>

              <Link
                href="/community-help"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors duration-150 ease-out"
              >
                <span>Open mutual aid board</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>

            <CommunityRequests />
          </div>
        </section>

        {/* 7. Onboarding CTA */}
        <OnboardingCTA />
      </main>
    </PageWrapper>
  );
}
