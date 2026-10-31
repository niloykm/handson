"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Clock, ShieldCheck, Heart, Sparkles, CheckCircle2, Users, ArrowUpRight } from "lucide-react";
import { SEED_TICKER_ITEMS, SeedTickerItem } from "../../data/handsonSeedData";

export default function ImpactTicker() {
  const [tickerItems, setTickerItems] = useState<SeedTickerItem[]>(SEED_TICKER_ITEMS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % tickerItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [tickerItems.length]);

  const currentItem = tickerItems[currentIndex];

  return (
    <section className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-zinc-50/70 dark:bg-zinc-950/40 backdrop-blur-xs py-3.5">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Live Action Ticker Banner */}
          <div className="flex items-center gap-3 w-full md:w-auto min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 text-[11px] font-semibold shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-400"></span>
              </span>
              <span>LIVE PULSE</span>
            </div>

            <div className="h-6 relative overflow-hidden flex-1 md:w-[480px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center gap-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate"
                >
                  <span className="text-sm shrink-0">{currentItem.icon}</span>
                  <span className="truncate">{currentItem.title}</span>
                  <span className="text-[11px] text-zinc-400 shrink-0 font-normal">
                    • {currentItem.timeAgo}
                  </span>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Unified Platform Truth Metrics (Consistent with Hero) */}
          <div className="hidden lg:flex items-center gap-6 text-xs text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-zinc-900 dark:text-white">2,400+</span>
              <span>Volunteers</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-zinc-900 dark:text-white">1,200+</span>
              <span>Events Held</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-zinc-900 dark:text-white">5,000+</span>
              <span>Verified Hours</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
            <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-semibold">
              <span>$0 Platform Fees</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
