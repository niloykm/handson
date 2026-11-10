"use client";
import React, { useState } from "react";
import { Terminal, Play, RotateCcw, Check, Clock, Cpu, HardDrive, Sliders, CheckCircle2 } from "lucide-react";

interface Scenario {
  id: string;
  name: string;
  lang: string;
  runtime: string;
  code: string;
  defaultParams: {
    capacity: number;
    rate: number;
  };
}

const SCENARIOS: Scenario[] = [
  {
    id: "rate-limiter",
    name: "Token Bucket Limiter",
    lang: "TypeScript",
    runtime: "Node.js 22",
    code: `export class TokenBucketLimiter {
  private tokens: number;
  private lastRefill: number = Date.now();

  constructor(
    public readonly capacity: number = 100,
    public readonly refillPerSec: number = 20
  ) {
    this.tokens = capacity;
  }

  public async allowRequest(cost = 1): Promise<boolean> {
    this.refill();
    if (this.tokens >= cost) {
      this.tokens -= cost;
      return true;
    }
    return false;
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec);
    this.lastRefill = now;
  }
}`,
    defaultParams: { capacity: 100, rate: 20 },
  },
  {
    id: "distributed-lock",
    name: "Distributed Redlock",
    lang: "Go",
    runtime: "Go 1.22",
    code: `package redlock

import (
  "context"
  "time"
  "github.com/handson/redis"
)

type Redlock struct {
  instances []*redis.Client
  quorum    int
  ttl       time.Duration
}

func (r *Redlock) Acquire(ctx context.Context, resource string, val string) (bool, error) {
  start := time.Now()
  votes := 0

  for _, client := range r.instances {
    ok, _ := client.SetNX(ctx, resource, val, r.ttl)
    if ok {
      votes++
    }
  }

  drift := time.Since(start)
  if votes >= r.quorum && drift < r.ttl {
    return true, nil
  }
  return false, nil
}`,
    defaultParams: { capacity: 5, rate: 200 },
  },
  {
    id: "lru-cache",
    name: "Zero-Alloc LRU Cache",
    lang: "Rust",
    runtime: "Rust 1.78",
    code: `pub struct LruCache<K, V> {
    map: HashMap<K, NonNull<Node<K, V>>>,
    head: Option<NonNull<Node<K, V>>>,
    tail: Option<NonNull<Node<K, V>>>,
    cap: usize,
}

impl<K: Hash + Eq, V> LruCache<K, V> {
    pub fn new(capacity: usize) -> Self {
        assert!(capacity > 0);
        Self {
            map: HashMap::with_capacity(capacity),
            head: None,
            tail: None,
            cap: capacity,
        }
    }

    #[inline(always)]
    pub fn get(&mut self, key: &K) -> Option<&V> {
        // Zero-alloc lookup with pointer promotion
        let node = self.map.get(key)?;
        unsafe { self.detach_and_push_front(*node) };
        Some(unsafe { &(*node.as_ptr()).val })
    }
}`,
    defaultParams: { capacity: 1024, rate: 10 },
  },
];

export default function InteractivePlayground() {
  const [selectedScenario, setSelectedScenario] = useState<Scenario>(SCENARIOS[0]);
  const [capacity, setCapacity] = useState(SCENARIOS[0].defaultParams.capacity);
  const [rate, setRate] = useState(SCENARIOS[0].defaultParams.rate);
  const [isExecuting, setIsExecuting] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState<string[]>([
    "Sandbox initialized in isolated WebAssembly microVM.",
    "Adjust parameters above and click 'Execute Sandbox Verification'.",
  ]);
  const [metrics, setMetrics] = useState({ latency: "1.2ms", p99: "2.4ms", memory: "18.4MB" });

  const handleSelectScenario = (sc: Scenario) => {
    setSelectedScenario(sc);
    setCapacity(sc.defaultParams.capacity);
    setRate(sc.defaultParams.rate);
    setConsoleOutput([
      `Switched runtime to ${sc.runtime} [${sc.lang}].`,
      "Environment pre-warmed. Click 'Execute Sandbox Verification' to run tests.",
    ]);
  };

  const handleExecute = () => {
    if (isExecuting) return;
    setIsExecuting(true);
    setConsoleOutput([
      `[00:00.005] Spawning ${selectedScenario.runtime} runtime isolate...`,
      `[00:00.014] Injecting parameters: { capacity: ${capacity}, rate: ${rate} }`,
      `[00:00.021] Compiling test suite against AST...`,
    ]);

    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        `[00:00.038] Running concurrency stress test (1,000 parallel workers)...`,
        `  ✔ PASS: test_burst_containment (Burst capacity capped at ${capacity})`,
        `  ✔ PASS: test_leak_prevention (Refill stabilized at ${rate}/sec)`,
      ]);
      setMetrics({
        latency: `${(0.8 + Math.random() * 0.5).toFixed(2)}ms`,
        p99: `${(1.8 + Math.random() * 0.8).toFixed(2)}ms`,
        memory: `${(16 + Math.random() * 4).toFixed(1)}MB`,
      });
    }, 500);

    setTimeout(() => {
      setConsoleOutput((prev) => [
        ...prev,
        `[00:00.052] Telemetry verification: 0 dropped packets, 0 memory leaks.`,
        `✓ All assertions passed successfully. [Exit Code: 0]`,
      ]);
      setIsExecuting(false);
    }, 1100);
  };

  return (
    <section className="py-14 lg:py-18 bg-zinc-50/50 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-zinc-200/60 dark:bg-zinc-800/80 text-zinc-800 dark:text-zinc-200 text-xs font-mono mb-3 border border-zinc-300/60 dark:border-zinc-700/60">
              <Terminal className="w-4 h-4 stroke-[1.5] text-emerald-500" />
              <span>LIVE PLAYGROUND</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-white leading-tight">
              Test drive the sandbox in your browser.
            </h2>
            <p className="text-neutral-400 text-xs md:text-sm mt-1.5 leading-relaxed">
              Select a real-world concurrency or systems challenge. Inspect the source, adjust parameters, and execute live assertions.
            </p>
          </div>

          {/* Scenario Selector Pills */}
          <div className="flex items-center gap-1.5 bg-zinc-200/60 dark:bg-zinc-900 p-1 rounded-md border border-zinc-300 dark:border-zinc-800 font-mono text-xs">
            {SCENARIOS.map((sc) => {
              const active = selectedScenario.id === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => handleSelectScenario(sc)}
                  className={`px-3 py-1.5 rounded text-xs transition-all duration-150 ease-out cursor-pointer ${
                    active
                      ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium shadow-xs border border-zinc-300 dark:border-zinc-700"
                      : "text-neutral-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {sc.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Playground Window Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 shadow-sm">
          
          {/* Code Viewer (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-950 p-4 font-mono text-xs">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800 text-[11px] text-zinc-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span className="text-zinc-200 font-medium">{selectedScenario.name}</span>
                  <span className="text-zinc-500">•</span>
                  <span className="text-zinc-400">{selectedScenario.runtime}</span>
                </div>
                <span className="text-[10px] uppercase tracking-wider text-emerald-400">
                  Read / Execute
                </span>
              </div>

              <div className="max-h-[300px] overflow-y-auto text-[11.5px] leading-relaxed text-zinc-300">
                <pre className="overflow-x-auto">
                  <code>
                    {selectedScenario.code.split("\n").map((line, idx) => (
                      <div key={idx} className="table-row">
                        <span className="table-cell select-none pr-3 text-zinc-600 text-right text-[11px] tabular-nums">
                          {idx + 1}
                        </span>
                        <span className="table-cell whitespace-pre">{line}</span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>
            </div>

            {/* Parameter Adjustment Controls */}
            <div className="pt-3 mt-3 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-300">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500">Capacity:</span>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-16 px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-white font-mono text-xs text-center"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-zinc-500">Rate / TTL:</span>
                  <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(Number(e.target.value))}
                    className="w-16 px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-white font-mono text-xs text-center"
                  />
                </div>
              </div>

              <button
                onClick={handleExecute}
                disabled={isExecuting}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-all duration-150 ease-out active:scale-95 disabled:opacity-50 cursor-pointer shadow-xs"
              >
                {isExecuting ? (
                  <>
                    <Clock className="w-4 h-4 stroke-[1.5] animate-spin" />
                    <span>Executing Tests...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 stroke-[1.5] fill-current" />
                    <span>Execute Sandbox Verification</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Terminal Output & Telemetry (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-900/90 p-4 font-mono text-xs">
            <div>
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800 text-[11px] text-zinc-400">
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 stroke-[1.5] text-emerald-400" />
                  <span className="font-semibold text-zinc-200">Execution Stdout</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                  <span>SANDBOX_ID: vm_4482</span>
                </div>
              </div>

              {/* Console Logs */}
              <div className="space-y-1.5 max-h-[240px] overflow-y-auto text-[11px] text-zinc-300">
                {consoleOutput.map((log, i) => (
                  <div
                    key={i}
                    className={`flex items-start gap-1.5 ${
                      log.includes("✔") || log.includes("✓")
                        ? "text-emerald-400 font-medium"
                        : log.includes("[00:")
                        ? "text-zinc-300"
                        : "text-zinc-400"
                    }`}
                  >
                    <span className="select-none text-zinc-600">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Metrics Telemetry Footer */}
            <div className="pt-3 mt-3 border-t border-zinc-800 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500 uppercase">Avg Latency</div>
                <div className="font-semibold text-emerald-400 tabular-nums">{metrics.latency}</div>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500 uppercase">p99 Latency</div>
                <div className="font-semibold text-white tabular-nums">{metrics.p99}</div>
              </div>
              <div className="p-2 rounded bg-zinc-950 border border-zinc-800">
                <div className="text-[10px] text-zinc-500 uppercase">Memory RSS</div>
                <div className="font-semibold text-sky-400 tabular-nums">{metrics.memory}</div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
