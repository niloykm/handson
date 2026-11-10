"use client";
import React from "react";
import { Terminal, Cpu, CheckCircle2, ArrowRight, ShieldCheck, Layers, Play } from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      phase: "INGRESS & CONFIGURATION",
      title: "Input & Configure",
      description:
        "Select your runtime environment or clone directly from Git. Inject encrypted environment variables with zero leakage to client storage.",
      badge: "AST Engine",
      codeSnippet: `// 1. Define runtime environment
const env = await handson.init({
  runtime: "node-22.4",
  vcpus: 2,
  memoryMb: 128,
  vault: "prod_secrets"
});`,
      highlights: ["Polyglot LSP auto-complete", "Encrypted secret injection", "Zero local node_modules"],
    },
    {
      step: "02",
      phase: "EPHEMERAL MICROVM",
      title: "Execute in Isolated Sandbox",
      description:
        "Every session provisions a hardened Linux microVM namespace in sub-30ms with isolated cgroups v2, memory limits, and locked network egress.",
      badge: "Firecracker v1.7",
      codeSnippet: `// 2. MicroVM boots in 24ms
[00:00.018] ns_spawn: container_rootfs_mounted
[00:00.024] cgroups: memory.max=128M vcpus=2
[00:00.028] runtime_ready: listening :8080`,
      highlights: ["< 28ms cold-start time", "cgroups v2 resource capping", "Sandboxed network policies"],
    },
    {
      step: "03",
      phase: "AUTOMATED TELEMETRY",
      title: "Verify & Assert Results",
      description:
        "Run unit assertions, benchmark latency percentiles (p50/p95/p99), and verify full-stack behavior with granular stdout telemetry.",
      badge: "Real-time Assert",
      codeSnippet: `// 3. Automated verification pass
✔ test_throughput (10,000 req/s): PASS
✔ test_memory_leak (0 bytes diff): PASS
✔ p99 latency: 1.42ms [Status: VERIFIED]`,
      highlights: ["Sub-ms assertion execution", "Exportable JSON audit logs", "Deterministic results"],
    },
  ];

  return (
    <section className="py-14 lg:py-18 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-200/60 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-300/60 dark:border-zinc-700/60">
            <Layers className="w-4 h-4 stroke-[1.5] text-emerald-500" />
            <span>EXECUTION PIPELINE</span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
            How it works: from raw source to verified output in seconds.
          </h2>

          <p className="text-neutral-400 text-xs md:text-sm mt-2 leading-relaxed">
            HandsOn eliminates local dependency friction with a strictly isolated 3-step execution pipeline designed for predictable, reproducible engineering.
          </p>
        </div>

        {/* 3-Step Cards Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((item, idx) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-xs hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-150 ease-out"
            >
              <div>
                {/* Step Metadata Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                  <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    STEP {item.step}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-wider">
                    {item.phase}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Micro Code Artifact */}
                <div className="rounded-md bg-zinc-900 border border-zinc-800 p-2.5 font-mono text-[11px] text-zinc-300 overflow-x-auto mb-4">
                  <pre className="whitespace-pre font-mono leading-relaxed text-[10.5px]">
                    {item.codeSnippet}
                  </pre>
                </div>
              </div>

              {/* Highlights List */}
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
