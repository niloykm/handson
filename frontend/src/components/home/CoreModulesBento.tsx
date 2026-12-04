"use client";
import React from "react";
import Link from "next/link";
import { MapPin, Users, HeartHandshake, ShieldCheck, ArrowRight, Calendar } from "lucide-react";

export default function CoreModulesBento() {
  return (
    <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-200 dark:border-zinc-800">
            <Calendar className="w-4 h-4 stroke-[1.5] text-emerald-500" />
            <span>PLATFORM CAPABILITIES</span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
            Built for reliable neighborhood coordination.
          </h2>

          <p className="text-neutral-400 text-xs md:text-sm mt-2 leading-relaxed">
            Every workflow in HandsOn supports real community volunteering—from discovering events on a map to verifying contributed hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1 (Span 2 cols): Event Discovery & Map View */}
          <div className="md:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <MapPin className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Event Discovery &amp; Map View
                  </span>
                </div>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  Grid + Leaflet Map
                </span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Find Volunteer Drives Around Your Neighborhood
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-lg mb-6">
                Filter environmental cleanups, youth tutoring sessions, food drives, and health camps by category or location, and switch between card grid and interactive map views.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-300">
                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Categories</div>
                  <div className="text-white font-medium">8 Cause Areas</div>
                  <div className="text-[11px] text-zinc-400">Environment, Food, Health</div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Discovery</div>
                  <div className="text-white font-medium">Grid &amp; Map</div>
                  <div className="text-[11px] text-zinc-400">Location-aware pins</div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Tickets</div>
                  <div className="text-white font-medium">Instant Pass</div>
                  <div className="text-[11px] text-zinc-400">Schedule &amp; venue details</div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Responsive Directory</span>
              <Link href="/events" className="text-emerald-500 flex items-center gap-1 hover:underline">
                <span>Browse Events</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Card 2 (Span 1 col): Atomic Seat Capacity */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-sky-500/10 text-sky-500 border border-sky-500/20">
                    <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Atomic Seat Capacity
                  </span>
                </div>
              </div>

              <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Conflict-Free Registrations
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Event signups run inside Prisma database transactions so capacity limits and duplicate-registration checks stay consistent under concurrent bookings.
              </p>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
              <span>Prisma Transactions</span>
              <span className="text-emerald-500">Capacity Enforced</span>
            </div>
          </div>

          {/* Card 3 (Span 1 col): Neighborhood Mutual Aid */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <HeartHandshake className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Neighborhood Mutual Aid
                  </span>
                </div>
              </div>

              <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Direct Community Support
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Post urgent neighborly requests—from blood donations and tutoring to grocery deliveries—and offer direct assistance via community chat.
              </p>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
              <span>Urgency Triage</span>
              <Link href="/community-help" className="text-emerald-500 hover:underline">
                View Requests
              </Link>
            </div>
          </div>

          {/* Card 4 (Span 2 cols): Volunteer Teams & Verified Hours */}
          <div className="md:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <Users className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Volunteer Teams &amp; Verified Hours
                  </span>
                </div>
                <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                  Organizer RBAC
                </span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Teams, Leaderboards &amp; Organizer-Reviewed Service Logs
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-lg mb-5">
                Form public or private volunteer squads, coordinate recurring drives, and submit completed hours to an organizer/admin approval queue that prevents self-approval.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Teams &amp; Verification Queue</span>
              <Link href="/teams" className="text-emerald-500 flex items-center gap-1 hover:underline">
                <span>Explore Teams</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
