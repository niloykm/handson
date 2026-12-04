"use client";
import React from "react";
import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";

export default function OnboardingCTA() {
  return (
    <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 md:p-12 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl space-y-5 relative z-10">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400">
              <HeartHandshake className="w-4 h-4 stroke-[1.5]" />
              <span>COMMUNITY ACTION PLATFORM</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Ready to make a local impact?
            </h2>

            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl">
              Join neighborhood volunteer events, support mutual aid requests, or organize a new initiative with verified attendance and service-hour tracking.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/signup"
                className="btn-saas btn-primary !h-10 !px-5 rounded-md text-xs font-semibold shadow-xs"
              >
                <span>Create Volunteer Account</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>

              <Link
                href="/events"
                className="btn-saas btn-secondary !h-10 !px-4 rounded-md text-xs font-medium border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
              >
                <span>Browse Events</span>
              </Link>

              <Link
                href="/community-help"
                className="btn-saas btn-outline !h-10 !px-4 rounded-md text-xs font-mono text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10"
              >
                <span>View Mutual Aid</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-6 text-[11px] font-mono text-neutral-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 stroke-[1.5] text-emerald-400" />
                <span>Organizer-Verified Hours</span>
              </span>
              <span>•</span>
              <span>Capacity-Guarded Events</span>
              <span>•</span>
              <span>Direct Community Aid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
