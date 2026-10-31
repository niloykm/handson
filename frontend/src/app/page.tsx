"use client";
import React, { useRef } from "react";
import Link from "next/link";
import CommunityRequests from "../components/home/CommunityRequests";
import FeaturedEvents from "../components/home/FeaturedEvents";
import HeroSection from "../components/home/HeroSection";
import ImpactTicker from "../components/home/ImpactTicker";
import MapExplorer from "../components/MapExplorer";
import { ArrowRight, Calendar, Heart, Users, Sparkles, MapPin } from "lucide-react";
import PageWrapper from "../components/PageWrapper";

export default function Home() {
  const eventsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  return (
    <PageWrapper>
      <div className="space-y-0 text-zinc-900 dark:text-zinc-100">
        
        {/* Hero Section */}
        <HeroSection />

        {/* Live Community Impact Ticker (Replaces Redundant & Contradictory Stats Banner) */}
        <ImpactTicker />

        {/* Upcoming Opportunities */}
        <section ref={eventsRef} className="py-14 bg-white dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-zinc-800/80 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div className="max-w-xl space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40 text-xs font-medium">
                  <Calendar size={13} />
                  <span>Upcoming Opportunities</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                  Make an impact in your <span className="text-emerald-600 dark:text-emerald-400">Neighborhood</span>.
                </h2>
              </div>
              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
              >
                <span>See all events</span>
                <ArrowRight size={14} />
              </Link>
            </div>
            <FeaturedEvents />
          </div>
        </section>

        {/* Interactive Neighborhood Map Discovery Section */}
        <section className="py-14 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-200/70 dark:border-zinc-800/80">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6 gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40 text-xs font-medium">
                  <MapPin size={13} />
                  <span>Hyper-Local Map Discovery</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                  Explore Initiatives by <span className="text-emerald-600 dark:text-emerald-400">Neighborhood Map</span>.
                </h2>
              </div>
              <p className="text-xs text-zinc-500 max-w-md">
                Live interactive spatial map powered by Leaflet. Click any pin to inspect the initiative and claim an instant volunteer pass.
              </p>
            </div>

            <MapExplorer height="460px" />
          </div>
        </section>

        {/* Community Help / Direct Mutual Aid */}
        <section className="py-14 bg-white dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-zinc-800/80">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200/50 dark:border-rose-800/40 text-xs font-medium">
                  <Heart size={13} />
                  <span>Direct Mutual Aid</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight leading-tight">
                  Hearts needing a <span className="text-emerald-600 dark:text-emerald-400">Helping Hand</span>.
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-xs md:text-sm leading-relaxed max-w-md">
                  Real people, real local needs. From emergency blood requests to grocery errands or senior mentoring, every gesture shapes a stronger community.
                </p>
                <div className="pt-2">
                  <Link
                    href="/community-help"
                    className="btn-saas btn-primary shadow-xs"
                  >
                    <span>Post a Request</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7" id="help-requests">
                <CommunityRequests />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-16 bg-zinc-50/50 dark:bg-zinc-900/20">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div ref={ctaRef} className="card-saas !p-8 md:!p-12 relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-900 to-zinc-950 text-white dark:from-zinc-900 dark:to-zinc-950 border border-zinc-800 shadow-md">
              <div className="max-w-2xl space-y-4 relative z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium">
                  <Sparkles size={13} />
                  <span>Get Started Today</span>
                </div>

                <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight">
                  Ready to build a stronger community?
                </h2>

                <p className="text-zinc-300 text-xs md:text-sm leading-relaxed max-w-lg">
                  Join our network of Change Makers. Whether you lead a local team or donate an hour a week, every contribution shapes a better future.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/signup"
                    className="btn-saas btn-primary !bg-emerald-500 hover:!bg-emerald-400 text-zinc-950 font-semibold"
                  >
                    <span>Create Free Account</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/teams"
                    className="btn-saas text-white border border-zinc-700 hover:bg-zinc-800"
                  >
                    <span>Browse Teams</span>
                  </Link>
                </div>
              </div>

              {/* Decorative Icon Graphic */}
              <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 w-32 h-32 rounded-xl bg-zinc-800/50 border border-zinc-700/60 items-center justify-center text-zinc-500 pointer-events-none">
                <Users size={56} className="text-emerald-500/60" />
              </div>
            </div>
          </div>
        </section>

      </div>
    </PageWrapper>
  );
}
