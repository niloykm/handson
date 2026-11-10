"use client";
import React, { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Appcontext } from "../../context/Appcontext";
import { ArrowRight, Copy, Check, Terminal, Zap, ShieldCheck } from "lucide-react";

export default function OnboardingCTA() {
  const { loginDemoAccount } = useContext(Appcontext);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const cliCommand = "npx handson@latest init my-sandbox";

  const handleCopy = () => {
    navigator.clipboard.writeText(cliCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handle1ClickDemo = () => {
    if (loginDemoAccount) loginDemoAccount();
    router.push("/dashboard");
  };

  return (
    <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-white p-8 md:p-12 relative overflow-hidden shadow-lg">
          
          {/* Subtle Background Accent */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl space-y-5 relative z-10">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-emerald-400">
              <Zap className="w-4 h-4 stroke-[1.5]" />
              <span>ZERO LOCAL DEPENDENCIES REQUIRED</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
              Eliminate environment drift. Spin up your first sandbox in 28ms.
            </h2>

            {/* Subtitle */}
            <p className="text-neutral-400 text-xs md:text-sm leading-relaxed max-w-xl">
              Write, execute, and verify code across 14 polyglot runtimes. Integrate automated assertion harnesses with your existing CI/CD pipelines in minutes.
            </p>

            {/* CLI Command Copy Box */}
            <div className="flex items-center justify-between p-2.5 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs max-w-md">
              <div className="flex items-center gap-2 text-zinc-300">
                <span className="text-zinc-500 select-none">$</span>
                <span>{cliCommand}</span>
              </div>
              <button
                onClick={handleCopy}
                aria-label="Copy CLI command"
                className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all duration-150 ease-out cursor-pointer"
                title="Copy command"
              >
                {copied ? (
                  <Check className="w-4 h-4 stroke-[1.5] text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 stroke-[1.5]" />
                )}
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/signup"
                className="btn-saas btn-primary !h-10 !px-5 rounded-md text-xs font-semibold shadow-xs"
              >
                <span>Launch Free Sandbox</span>
                <ArrowRight className="w-4 h-4 stroke-[1.5]" />
              </Link>

              <Link
                href="/events"
                className="btn-saas btn-secondary !h-10 !px-4 rounded-md text-xs font-medium border border-zinc-700 bg-zinc-900 text-white hover:bg-zinc-800"
              >
                <span>Browse Sandboxes</span>
              </Link>

              <button
                type="button"
                onClick={handle1ClickDemo}
                className="btn-saas btn-outline !h-10 !px-3.5 rounded-md text-xs font-mono text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/10 cursor-pointer"
              >
                <Zap className="w-4 h-4 stroke-[1.5]" />
                <span>⚡ 1-Click Recruiter Demo</span>
              </button>
            </div>

            {/* Compliance / Guarantees Strip */}
            <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-6 text-[11px] font-mono text-neutral-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 stroke-[1.5] text-emerald-400" />
                <span>SOC-2 Type II Certified</span>
              </span>
              <span>•</span>
              <span>Zero Tracking Cookies</span>
              <span>•</span>
              <span>Open Source MIT Core</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
