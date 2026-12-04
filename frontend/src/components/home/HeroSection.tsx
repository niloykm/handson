"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { Appcontext } from "../../context/Appcontext";
import { SEED_EVENTS } from "../../data/handsonSeedData";
import { ArrowRight, Calendar, MapPin, Users, HeartHandshake, ShieldCheck } from "lucide-react";

export default function HeroSection() {
  const { isLoggedIn, events } = useContext(Appcontext);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const upcomingEvents = (events && events.length > 0 ? events : SEED_EVENTS).slice(0, 3);
  const primaryEvent: any = upcomingEvents[0] || SEED_EVENTS[0];
  const primaryEventId = primaryEvent?._id || primaryEvent?.id || "ev-1";
  const spotsTotal = primaryEvent?.maxParticipants || primaryEvent?.spotsTotal || 35;
  const spotsFilled =
    primaryEvent?.spotsFilled ??
    (Array.isArray(primaryEvent?.participants) ? primaryEvent.participants.length : 12);
  const fillPercent = Math.min(100, Math.round((spotsFilled / Math.max(spotsTotal, 1)) * 100));

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <div
        className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none -z-10"
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Main Hero Copy & CTAs (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">Community Volunteering</span>
              <span className="text-zinc-400 dark:text-zinc-500">•</span>
              <span className="text-zinc-600 dark:text-zinc-400">Events, Mutual Aid & Verified Hours</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
              Coordinate local volunteering and{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                neighborhood mutual aid.
              </span>
            </h1>

            <p className="text-zinc-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl">
              Discover nearby volunteer events, reserve seats with real-time capacity tracking, answer neighborhood mutual aid requests, and log organizer-verified impact hours.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/events"
                className="btn-saas btn-primary !h-10 !px-5 rounded-md font-semibold text-xs tracking-tight shadow-sm"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>

              <Link
                href="/community-help"
                className="btn-saas btn-secondary !h-10 !px-4 rounded-md text-xs font-medium"
              >
                <span>Community Mutual Aid</span>
              </Link>

              <Link
                href={mounted && isLoggedIn ? "/dashboard" : "/signup"}
                className="btn-saas btn-outline !h-10 !px-4 rounded-md text-xs font-mono text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10"
              >
                <span>{mounted && isLoggedIn ? "Go to Dashboard" : "Create Account"}</span>
              </Link>
            </div>

            {/* Grounded Feature Highlights Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight">
                  Capacity Guarded
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Atomic Seat Booking
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight">
                  Grid &amp; Map View
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Neighborhood Discovery
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight">
                  Mutual Aid Board
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Direct Peer Support
                </div>
              </div>

              <div>
                <div className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight">
                  Organizer Verified
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Volunteer Hour Logs
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Upcoming Event Preview Card (Col 5) */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-900/80 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-700 dark:text-zinc-200 font-semibold">
                  <Calendar className="w-4 h-4 text-emerald-500 stroke-[1.5]" />
                  <span>Featured Upcoming Event</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {primaryEvent?.category || "Community"}
                </span>
              </div>

              <div className="p-5 space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-zinc-900 dark:text-white leading-snug">
                    {primaryEvent?.title}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">
                    {primaryEvent?.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs text-zinc-600 dark:text-zinc-300 bg-white dark:bg-zinc-950 p-3 rounded-lg border border-zinc-200/80 dark:border-zinc-800">
                  <div className="flex items-center gap-2 min-w-0">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">{primaryEvent?.location || "Local Community"}</span>
                  </div>
                  <div className="flex items-center gap-2 min-w-0">
                    <Users className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="truncate">
                      {spotsFilled} / {spotsTotal} seats
                    </span>
                  </div>
                </div>

                {/* Seat Capacity Bar */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span>Seat Availability</span>
                    <span className="tabular-nums font-medium text-zinc-900 dark:text-zinc-200">
                      {Math.max(spotsTotal - spotsFilled, 0)} spots remaining
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                      style={{ width: `${fillPercent}%` }}
                    />
                  </div>
                </div>

                {/* Secondary Upcoming List */}
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    More Open Initiatives
                  </div>
                  {upcomingEvents.slice(1, 3).map((ev: any) => (
                    <Link
                      key={ev._id || ev.id}
                      href={`/events/${ev._id || ev.id}`}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 hover:border-emerald-500/40 transition-colors text-xs"
                    >
                      <span className="font-medium text-zinc-900 dark:text-zinc-100 truncate pr-2">
                        {ev.title}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 shrink-0">
                        {ev.location?.split(",")[0] || "View"}
                      </span>
                    </Link>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Organizer-verified hours</span>
                  </div>
                  <Link
                    href={`/events/${primaryEventId}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <span>View Initiative</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
