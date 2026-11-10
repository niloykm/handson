"use client";
import React, { useState } from "react";
import { Play, Copy, Check, Terminal, Cpu, Clock, HardDrive, CheckCircle2 } from "lucide-react";

interface CodeTab {
  name: string;
  file: string;
  lang: string;
  code: string;
}

const SAMPLE_FILES: CodeTab[] = [
  {
    name: "sandbox.ts",
    file: "src/sandbox.ts",
    lang: "typescript",
    code: `import { createSandbox, MicroVM } from "@handson/runtime";

export async function bootService(): Promise<MicroVM> {
  const vm = await createSandbox({
    runtime: "node-22-microvm",
    memoryLimitMb: 128,
    isolatedNamespaces: ["net", "ipc", "pid"],
  });

  // Attach rate-limiting token bucket middleware
  vm.use(async (req, res, next) => {
    const allowed = await vm.limiter.consume(req.ip, 1);
    if (!allowed) {
      return res.status(429).json({ error: "Rate limit exceeded" });
    }
    return next();
  });

  await vm.listen(8080);
  return vm;
}`
  },
  {
    name: "tests.spec.ts",
    file: "tests/suite.spec.ts",
    lang: "typescript",
    code: `import { describe, it, expect } from "@handson/assert";
import { bootService } from "../src/sandbox";

describe("MicroVM Runtime Verification", () => {
  it("should boot isolated sandbox in < 30ms", async () => {
    const t0 = performance.now();
    const vm = await bootService();
    const bootTime = performance.now() - t0;
    
    expect(bootTime).toBeLessThan(30);
    expect(vm.status).toBe("ready");
    expect(vm.memoryUsedMb).toBeLessThan(42);
  });

  it("should enforce token bucket burst limits", async () => {
    const vm = await bootService();
    const burst = await Promise.all(
      Array.from({ length: 50 }).map(() => vm.simulate("/ping"))
    );
    expect(burst.filter(r => r.status === 200).length).toBe(20);
    expect(burst.filter(r => r.status === 429).length).toBe(30);
  });
});`
  },
  {
    name: "config.json",
    file: "handson.config.json",
    lang: "json",
    code: `{
  "$schema": "https://handson.dev/schema/v2.json",
  "project": "distributed-rate-limiter",
  "runtime": "node:22.4-alpine",
  "microvm": {
    "vcpus": 2,
    "memory_mb": 128,
    "boot_timeout_ms": 50,
    "firewall": {
      "egress": "deny-all",
      "allowed_domains": ["api.internal.local"]
    }
  },
  "assertions": {
    "concurrency_limit": 1000,
    "max_p99_latency_ms": 4.5
  }
}`
  }
];

export default function HeroCodeTerminal() {
  const [activeTab, setActiveTab] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [runLogs, setRunLogs] = useState<string[]>([
    "microvm: ready [node-22.4 | cgroups v2 | 128MB]",
    "press 'Run Sandbox' to compile & verify assertions",
  ]);
  const [activeStatus, setActiveStatus] = useState<"IDLE" | "EXECUTING" | "VERIFIED">("IDLE");

  const handleCopy = () => {
    navigator.clipboard.writeText(SAMPLE_FILES[activeTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunExecution = () => {
    if (isRunning) return;
    setIsRunning(true);
    setActiveStatus("EXECUTING");
    setRunLogs([
      "→ Initializing Firecracker microVM namespace...",
      "→ Mounting read-only rootfs + ephemeral tmpfs (12ms)",
    ]);

    setTimeout(() => {
      setRunLogs((prev) => [
        ...prev,
        "→ Compiling src/sandbox.ts via native v8 isolate...",
        "→ Running test suite (2 test cases)...",
        "  ✔ PASS: should boot isolated sandbox in < 30ms (24.2ms)",
        "  ✔ PASS: should enforce token bucket burst limits (18.1ms)",
      ]);
    }, 600);

    setTimeout(() => {
      setRunLogs((prev) => [
        ...prev,
        "→ Telemetry: p99=2.8ms | RSS=38.4MB | CPU=0.14 vCPU",
        "✓ All 2 assertions passed. Zero leak detected. [Exit 0]",
      ]);
      setIsRunning(false);
      setActiveStatus("VERIFIED");
    }, 1300);
  };

  return (
    <div className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100 shadow-xl overflow-hidden font-mono text-xs">
      {/* Top Window Bar */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-zinc-900/90 border-b border-zinc-800 select-none">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-zinc-500 text-[11px] ml-2 hidden sm:inline">
            handson-sandbox // microvm-node-22
          </span>
        </div>

        {/* Live Status Tag */}
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-zinc-800/90 border border-zinc-700/60 text-[11px] tabular-nums">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                activeStatus === "EXECUTING"
                  ? "bg-amber-400 animate-ping"
                  : activeStatus === "VERIFIED"
                  ? "bg-emerald-400"
                  : "bg-emerald-500/80"
              }`}
            />
            <span className="text-zinc-300">
              {activeStatus === "EXECUTING"
                ? "RUNNING"
                : activeStatus === "VERIFIED"
                ? "PASSED (0 errors)"
                : "28ms COLD START"}
            </span>
          </div>

          <button
            onClick={handleCopy}
            aria-label="Copy snippet"
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all duration-150 ease-out"
            title="Copy code snippet"
          >
            {copied ? (
              <Check className="w-4 h-4 stroke-[1.5] text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Tabs & Action Strip */}
      <div className="flex items-center justify-between px-2 bg-zinc-900/50 border-b border-zinc-800/80">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
          {SAMPLE_FILES.map((file, idx) => {
            const isActive = activeTab === idx;
            return (
              <button
                key={file.name}
                onClick={() => setActiveTab(idx)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-150 ease-out flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? "bg-zinc-800 text-white border border-zinc-700/80 font-medium"
                    : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent"
                }`}
              >
                <span>{file.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tactile Run Button */}
        <button
          onClick={handleRunExecution}
          disabled={isRunning}
          aria-label="Run sandbox execution"
          className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs transition-all duration-150 ease-out active:scale-95 disabled:opacity-50 cursor-pointer shadow-xs"
        >
          {isRunning ? (
            <>
              <Clock className="w-4 h-4 stroke-[1.5] animate-spin" />
              <span>Executing...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 stroke-[1.5] fill-current" />
              <span>Run Sandbox</span>
            </>
          )}
        </button>
      </div>

      {/* Code Editor Window */}
      <div className="p-4 bg-zinc-950 max-h-[260px] overflow-y-auto font-mono text-[11.5px] leading-relaxed text-zinc-300">
        <pre className="overflow-x-auto">
          <code>
            {SAMPLE_FILES[activeTab].code.split("\n").map((line, i) => (
              <div key={i} className="table-row">
                <span className="table-cell select-none pr-4 text-zinc-600 text-right text-[11px] tabular-nums">
                  {i + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {line.includes("//") ? (
                    <span className="text-zinc-500 italic">{line}</span>
                  ) : line.includes("import") || line.includes("export") || line.includes("async") || line.includes("function") || line.includes("const") ? (
                    <span>
                      <span className="text-emerald-400 font-medium">
                        {line.split(" ")[0]}
                      </span>{" "}
                      {line.slice(line.indexOf(" ") + 1)}
                    </span>
                  ) : line.includes("describe") || line.includes("it(") || line.includes("expect") ? (
                    <span className="text-sky-300">{line}</span>
                  ) : line.includes('"') ? (
                    <span className="text-amber-300/90">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* Live MicroVM Telemetry & Stdout Bar */}
      <div className="border-t border-zinc-800 bg-zinc-900/80 p-3">
        <div className="flex items-center justify-between text-[11px] text-zinc-400 pb-2 mb-2 border-b border-zinc-800/80">
          <div className="flex items-center gap-1.5">
            <Terminal className="w-4 h-4 stroke-[1.5] text-emerald-400" />
            <span className="font-semibold text-zinc-200">Terminal Telemetry</span>
          </div>
          <div className="flex items-center gap-3 tabular-nums">
            <span className="inline-flex items-center gap-1">
              <Cpu className="w-4 h-4 stroke-[1.5] text-zinc-500" />
              <span>0.14 vCPU</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <HardDrive className="w-4 h-4 stroke-[1.5] text-zinc-500" />
              <span>38.4MB / 128MB</span>
            </span>
          </div>
        </div>

        {/* Terminal Stdout Logs */}
        <div className="space-y-1 font-mono text-[11px] text-zinc-400 max-h-[92px] overflow-y-auto">
          {runLogs.map((log, index) => (
            <div
              key={index}
              className={`flex items-start gap-1.5 ${
                log.includes("✔") || log.includes("✓")
                  ? "text-emerald-400 font-medium"
                  : log.includes("→")
                  ? "text-zinc-300"
                  : "text-zinc-500"
              }`}
            >
              <span className="select-none text-zinc-600">$</span>
              <span>{log}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
