"use client";
import React from "react";
import Link from "next/link";
import PageWrapper from "../components/PageWrapper";
import HeroSection from "../components/home/HeroSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import CoreModulesBento from "../components/home/CoreModulesBento";
import InteractivePlayground from "../components/home/InteractivePlayground";
import OnboardingCTA from "../components/home/OnboardingCTA";
import FeaturedEvents from "../components/home/FeaturedEvents";
import { ArrowRight, Layers, Terminal, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <PageWrapper>
      <main className="min-h-screen text-zinc-900 dark:text-zinc-100 bg-white dark:bg-zinc-950">
        
        {/* 1. Direct Hero (Value Prop + Interactive Code Execution Widget) */}
        <HeroSection />

        {/* 2. "How It Works" 3-Step Technical Flow (Input -> Execute -> Verify) */}
        <HowItWorksSection />

        {/* 3. Core Modules / Features (Bento Grid with Asymmetric Cards) */}
        <CoreModulesBento />

        {/* 4. Interactive Playground / Preview Slice */}
        <InteractivePlayground />

        {/* Live Community Sandboxes & Peer Practice Sessions */}
        <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-200 dark:border-zinc-800">
                  <Terminal className="w-4 h-4 stroke-[1.5] text-emerald-500" />
                  <span>CURATED LABS & SESSIONS</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
                  Join active collaborative sandboxes.
                </h2>
                <p className="text-neutral-400 text-xs md:text-sm mt-1.5 leading-relaxed">
                  Join live engineering challenges, mutual aid coding sessions, and peer review groups with automated tickets and instant attendance verification.
                </p>
              </div>

              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors duration-150 ease-out"
              >
                <span>Browse all 9 lab sandboxes</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>
            </div>

            <FeaturedEvents />
          </div>
        </section>

        {/* 5. Clear Onboarding / Get Started CTA Panel */}
        <OnboardingCTA />

      </main>
    </PageWrapper>
  );
}
