"use client";
import React, { useContext, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Appcontext } from "../../context/Appcontext";
import { ArrowRight, Terminal, Shield, Zap, Sparkles, CheckCircle2 } from "lucide-react";
import HeroCodeTerminal from "./HeroCodeTerminal";

export default function HeroSection() {
  const { isLoggedIn, loginDemoAccount } = useContext(Appcontext);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handle1ClickDemo = () => {
    if (loginDemoAccount) loginDemoAccount();
    router.push("/dashboard");
  };

  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      {/* Background Architectural Grid Pattern */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(#e4e4e7_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none -z-10" 
      />

      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Hero Copy & CTAs (Col 7) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 text-xs font-mono">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">v2.4 Release</span>
              <span className="text-zinc-400 dark:text-zinc-500">•</span>
              <span className="text-zinc-600 dark:text-zinc-400">MicroVM Runtimes Live</span>
            </div>

            {/* Direct, Quantitative Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[48px] font-semibold tracking-tight text-zinc-900 dark:text-white leading-[1.12]">
              Execute code in 14 runtimes with{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                sub-30ms isolated sandboxes.
              </span>
            </h1>

            {/* Anti-Slop Subheadline */}
            <p className="text-zinc-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed max-w-xl">
              HandsOn provisions browser-native Linux microVMs and WebAssembly containers for real-time engineering practice, live technical pair programming, and automated verification. Zero local dependencies required.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={mounted && isLoggedIn ? "/dashboard" : "/signup"}
                className="btn-saas btn-primary !h-10 !px-5 rounded-md font-semibold text-xs tracking-tight shadow-sm"
              >
                <span>{mounted && isLoggedIn ? "Go to Dashboard" : "Start Building Now"}</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>

              <Link
                href="/events"
                className="btn-saas btn-secondary !h-10 !px-4 rounded-md text-xs font-medium"
              >
                <span>Explore Sandboxes</span>
              </Link>

              <button
                type="button"
                onClick={handle1ClickDemo}
                className="btn-saas btn-outline !h-10 !px-3.5 rounded-md text-xs font-mono text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10"
                title="Instant access for reviewers and technical recruiters"
              >
                <Zap className="w-4 h-4 stroke-[1.5] text-emerald-500" />
                <span>⚡ 1-Click Recruiter Demo</span>
              </button>
            </div>

            {/* Quantitative Telemetry Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 mt-6 border-t border-zinc-200 dark:border-zinc-800">
              <div>
                <div className="text-xl md:text-2xl font-mono font-semibold text-zinc-900 dark:text-white tracking-tight tabular-nums">
                  &lt; 28ms
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Cold Start Latency
                </div>
              </div>

              <div>
                <div className="text-xl md:text-2xl font-mono font-semibold text-zinc-900 dark:text-white tracking-tight tabular-nums">
                  14
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Polyglot Runtimes
                </div>
              </div>

              <div>
                <div className="text-xl md:text-2xl font-mono font-semibold text-zinc-900 dark:text-white tracking-tight tabular-nums">
                  100%
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Namespace Isolation
                </div>
              </div>

              <div>
                <div className="text-xl md:text-2xl font-mono font-semibold text-zinc-900 dark:text-white tracking-tight tabular-nums">
                  0
                </div>
                <div className="text-xs text-neutral-400 font-mono mt-0.5">
                  Local Setup Needed
                </div>
              </div>
            </div>

          </div>

          {/* Functional Product Artifact (Col 5) */}
          <div className="lg:col-span-5 w-full">
            <HeroCodeTerminal />
          </div>

        </div>
      </div>
    </section>
  );
}
