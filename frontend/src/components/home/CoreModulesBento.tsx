"use client";
import React, { useState } from "react";
import { 
  Cpu, 
  Terminal, 
  GitBranch, 
  Lock, 
  Layers, 
  Activity, 
  Sparkles, 
  Check, 
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Users
} from "lucide-react";

export default function CoreModulesBento() {
  const [activeRuntime, setActiveRuntime] = useState("node");

  const runtimes = [
    { id: "node", label: "Node.js 22", version: "v22.4.1", memory: "38MB", coldStart: "22ms" },
    { id: "rust", label: "Rust 1.78", version: "cargo 1.78", memory: "12MB", coldStart: "18ms" },
    { id: "go", label: "Go 1.22", version: "go 1.22.4", memory: "16MB", coldStart: "19ms" },
    { id: "python", label: "Python 3.12", version: "CPython 3.12", memory: "42MB", coldStart: "29ms" },
    { id: "sql", label: "Postgres 16", version: "pg 16.3", memory: "64MB", coldStart: "34ms" },
  ];

  return (
    <section className="py-14 lg:py-18 bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-200 dark:border-zinc-800">
            <Cpu className="w-4 h-4 stroke-[1.5] text-emerald-500" />
            <span>CORE ARCHITECTURE</span>
          </div>

          <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
            Engineered for high-density, low-latency execution.
          </h2>

          <p className="text-neutral-400 text-xs md:text-sm mt-2 leading-relaxed">
            Every layer of HandsOn is built with hardware-isolated primitives, strict memory bounds, and zero-drift container orchestration.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Card 1 (Span 2 cols): Hardware MicroVM Isolation Engine */}
          <div className="md:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <Zap className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Hardware-Level MicroVM Isolation
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">
                  24ms Cold Start
                </span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Firecracker KVM Virtualization Engine
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-lg mb-6">
                Unlike unisolated containers, each HandsOn session runs inside an isolated microVM with independent Linux kernel spaces, isolated network bridges, and strict memory boundaries.
              </p>

              {/* Technical Telemetry Dashboard Graphic */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs text-zinc-300">
                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Kernel Namespace</div>
                  <div className="text-white font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>cgroups-v2-active</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 tabular-nums">PID / NET / IPC isolated</div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Memory Footprint</div>
                  <div className="text-white font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>38.4MB / 128MB</span>
                  </div>
                  <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden mt-1">
                    <div className="bg-emerald-500 h-full w-[30%]"></div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-[10px] text-zinc-500 uppercase">Egress Firewall</div>
                  <div className="text-white font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Restricted Loopback</span>
                  </div>
                  <div className="text-[11px] text-zinc-400 tabular-nums">0 unauthorized egress</div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Host Kernel: Linux 6.8.0-kvm</span>
              <span className="text-emerald-500 flex items-center gap-1">
                <span>99.99% Isolation Guarantee</span>
                <ShieldCheck className="w-4 h-4 stroke-[1.5]" />
              </span>
            </div>
          </div>

          {/* Card 2 (Span 1 col): 14 Polyglot Runtimes */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-sky-500/10 text-sky-500 border border-sky-500/20">
                    <Layers className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Polyglot Runtimes
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-sky-500 font-medium">
                  14 Available
                </span>
              </div>

              <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Pre-Warmed Base Images
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Switch between language environments instantly without compiling dependencies from scratch.
              </p>

              {/* Runtime Pill Selector */}
              <div className="space-y-1.5 font-mono text-xs">
                {runtimes.map((r) => {
                  const isSelected = activeRuntime === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => setActiveRuntime(r.id)}
                      className={`w-full px-2.5 py-1.5 rounded-md flex items-center justify-between transition-all duration-150 ease-out cursor-pointer text-left ${
                        isSelected
                          ? "bg-zinc-900 text-white border border-zinc-700"
                          : "text-neutral-400 hover:text-white hover:bg-zinc-800/50 border border-transparent"
                      }`}
                    >
                      <span className="font-medium">{r.label}</span>
                      <div className="flex items-center gap-2 text-[10.5px] tabular-nums text-zinc-400">
                        <span>{r.memory}</span>
                        <span className="text-emerald-400">{r.coldStart}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
              <span>OCI Compliant</span>
              <span className="text-zinc-300">Fast-switch enabled</span>
            </div>
          </div>

          {/* Card 3 (Span 1 col): Collaborative Peer Pairing */}
          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-purple-500/10 text-purple-500 border border-purple-500/20">
                    <Users className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Live Collaboration
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-purple-400 font-medium">
                  &lt; 5ms Sync
                </span>
              </div>

              <h3 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Real-Time Pairing & Shared Stdio
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                Collaborate with peers or interview candidates in real time. Multi-cursor CRDT synchronizes code changes and shared terminal stdio pipes.
              </p>

              {/* Visual Peers Strip */}
              <div className="rounded-md bg-zinc-900 border border-zinc-800 p-3 font-mono text-[11px] space-y-2 text-zinc-300">
                <div className="flex items-center justify-between">
                  <span className="text-zinc-500">Connected Peers</span>
                  <span className="text-emerald-400 font-medium tabular-nums">3 active</span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="text-zinc-200">Alex (Editor)</span>
                    <span className="text-zinc-500 text-[10px]">L42:C18</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                    <span className="text-zinc-200">Devon (Reviewer)</span>
                    <span className="text-zinc-500 text-[10px]">L19:C4</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 text-[11px] font-mono text-neutral-400 flex items-center justify-between">
              <span>WebSocket CRDT</span>
              <span className="text-zinc-300">Zero merge collisions</span>
            </div>
          </div>

          {/* Card 4 (Span 2 cols): Automated Assertion Suite & Diff Inspector */}
          <div className="md:col-span-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-900/40 p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-150 ease-out">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200/80 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-md bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    <Activity className="w-4 h-4 stroke-[1.5]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-zinc-900 dark:text-white">
                    Verification Harness
                  </span>
                </div>
                <span className="font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400 font-medium">
                  Sub-ms Assertions
                </span>
              </div>

              <h3 className="text-lg font-semibold text-zinc-900 dark:text-white tracking-tight mb-1.5">
                Automated Test Harness & Latency Percentiles
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-lg mb-5">
                Every code execution automatically triggers your test suite with side-by-side AST diffing, memory profiling, and microsecond-level p50/p95/p99 latency breakdowns.
              </p>

              {/* Test Telemetry Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-md bg-zinc-900 border border-zinc-800 font-mono text-xs">
                <div>
                  <div className="text-[10px] text-zinc-500 uppercase">p50 Latency</div>
                  <div className="text-base font-semibold text-white tabular-nums">0.82ms</div>
                  <div className="text-[10px] text-emerald-400">Within SLA</div>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 uppercase">p95 Latency</div>
                  <div className="text-base font-semibold text-white tabular-nums">1.94ms</div>
                  <div className="text-[10px] text-emerald-400">Within SLA</div>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 uppercase">p99 Latency</div>
                  <div className="text-base font-semibold text-white tabular-nums">3.10ms</div>
                  <div className="text-[10px] text-emerald-400">Within SLA</div>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 uppercase">Memory Delta</div>
                  <div className="text-base font-semibold text-white tabular-nums">0.00MB</div>
                  <div className="text-[10px] text-emerald-400">No Leaks</div>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-zinc-200/60 dark:border-zinc-800/60 flex items-center justify-between text-xs font-mono text-neutral-400">
              <span>Harness: Jest / Vitest / Go Test / Cargo Test</span>
              <span className="text-emerald-500">CI/CD Output Ready</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
