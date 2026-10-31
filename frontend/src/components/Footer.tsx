"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Heart, ShieldCheck, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null);

  const privacyText = `At HandsOn, we are committed to protecting our community's trust and data privacy. We never monetize or sell personal volunteer data. Location information is utilized solely to display hyper-local neighborhood mutual aid opportunities. Contact details exchanged during mutual aid offers are strictly shared between verified organizers and verified responders with explicit consent.`;

  const termsText = `HandsOn is a civic platform dedicated to matching skills with neighborhood needs. All volunteers and organizers agree to uphold community mutual respect, attend registered commitments responsibly, and support disaster relief and aid initiatives in good faith. False or commercial spam postings are strictly prohibited.`;

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-950/60 text-zinc-600 dark:text-zinc-400 py-12 text-xs">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-zinc-200 dark:border-zinc-800/60">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2 group text-zinc-900 dark:text-white font-semibold text-base tracking-tight">
              <div className="w-7 h-7 rounded-md bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-bold text-sm shadow-xs">
                H
              </div>
              <span>HandsOn</span>
              <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/40">
                v2.0 Production
              </span>
            </Link>

            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-relaxed max-w-sm">
              A high-impact community platform matching neighborhood volunteer needs with active, dedicated local change makers.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a 
                href="https://github.com/niloydiu/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                aria-label="GitHub"
              >
                <FaGithub size={14} />
              </a>
              <a 
                href="https://www.linkedin.com/in/niloykumarmohonta000/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={14} />
              </a>
              <a 
                href="https://x.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all"
                aria-label="Twitter / X"
              >
                <FaXTwitter size={14} />
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider">Platform</h4>
              <ul className="space-y-2">
                {[
                  { name: "Feed & Events", href: "/events" },
                  { name: "Browse Teams", href: "/teams" },
                  { name: "Mutual Aid", href: "/community-help" },
                  { name: "Support Hub", href: "/support" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider">Account</h4>
              <ul className="space-y-2">
                {[
                  { name: "Sign In", href: "/login" },
                  { name: "Create Account", href: "/signup" },
                  { name: "Impact Dashboard", href: "/dashboard" },
                ].map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider">Community</h4>
              <ul className="space-y-2">
                <li>
                  <a href="https://github.com/niloydiu/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                    Open Source
                  </a>
                </li>
                <li>
                  <a href="https://niloykm.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-white transition-colors">
                    Developer Portfolio
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-zinc-500">
          <div className="flex items-center gap-2">
            <span>© {currentYear} HandsOn Platform. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
              Platform Operational
            </span>
            <button 
              onClick={() => setModalContent({ title: "HandsOn Privacy Policy", content: privacyText })}
              className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setModalContent({ title: "HandsOn Terms of Service", content: termsText })}
              className="hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      <AnimatePresence>
        {modalContent && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalContent(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 z-10 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="text-emerald-500" size={18} />
                  <span>{modalContent.title}</span>
                </h3>
                <button
                  onClick={() => setModalContent(null)}
                  className="w-7 h-7 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center"
                >
                  <X size={15} />
                </button>
              </div>

              <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed whitespace-pre-line">
                {modalContent.content}
              </p>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setModalContent(null)}
                  className="btn-saas btn-primary !h-8 text-xs"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
