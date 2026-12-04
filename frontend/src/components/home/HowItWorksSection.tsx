"use client";
import React from "react";
import { Layers, CheckCircle2 } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      phase: "EVENT & AID DISCOVERY",
      title: "Discover Local Events",
      description:
        "Browse nearby volunteer initiatives and mutual aid requests by category, urgency, or interactive neighborhood map view.",
      highlights: [
        "Filter by cause and neighborhood",
        "Switch between grid and map views",
        "Inspect time commitment and requirements",
      ],
    },
    {
      step: "02",
      phase: "SEAT RESERVATION",
      title: "Reserve Your Spot",
      description:
        "Claim your volunteer spot with capacity-enforced registration, receive an event ticket, and coordinate with your team.",
      highlights: [
        "Capacity-checked atomic registration",
        "Instant digital volunteer pass",
        "Direct organizer and team coordination",
      ],
    },
    {
      step: "03",
      phase: "IMPACT VERIFICATION",
      title: "Log & Verify Hours",
      description:
        "Submit your completed volunteer hours for organizer review and build a verified record of community impact across teams.",
      highlights: [
        "Organizer and admin approval queue",
        "Self-approval blocked by RBAC",
        "Track cumulative hours and points",
      ],
    },
  ];

  return (
    <section className="py-14 lg:py-18 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-200/60 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-300/60 dark:border-zinc-700/60">
            <Layers className="w-4 h-4 stroke-[1.5] text-emerald-500" />
            <span>HOW HANDSON WORKS</span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
            From discovering a need to verified community impact.
          </h2>

          <p className="text-neutral-400 text-xs md:text-sm mt-2 leading-relaxed">
            HandsOn connects volunteers, organizers, and neighbors in three straightforward steps—keeping schedules, seats, and verified hours organized.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-xs hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-150 ease-out"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    STEP {item.step}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                    {item.phase}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <ul className="space-y-1.5 text-[11.5px] font-mono text-neutral-400">
                  {item.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.5] text-emerald-500 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
