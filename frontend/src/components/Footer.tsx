"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { Terminal, Shield, Activity, X, Check, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null);

  const securityContent = `HandsOn enforces authenticated sessions, organizer-verified volunteer hour approvals, and transactional seat capacity guards across every community initiative.`;
  const privacyContent = `We collect only the profile details, event registrations, and volunteer logs you submit to coordinate local initiatives and verify service hours.`;
  const termsContent = `Volunteers and organizers agree to post accurate local opportunities, uphold respectful community conduct, and submit truthful service hour records.`;

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-neutral-400 text-xs py-12">
      <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
        
        {/* Community Network Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-8 border-b border-zinc-200 dark:border-zinc-800 gap-3">
          <div className="flex items-center gap-2.5 font-mono text-xs">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-zinc-900 dark:text-white">
              HandsOn Community Network
            </span>
            <span className="text-zinc-400 dark:text-zinc-600">•</span>
            <span className="text-neutral-400">Local Volunteering, Mutual Aid & Impact Tracking</span>
          </div>

          <div className="font-mono text-[11px] text-neutral-400 flex items-center gap-2">
            <span>Verified Hours</span>
            <span className="text-zinc-800 dark:text-zinc-200 font-medium">Organizer Reviewed • Map & Grid Discovery</span>
          </div>
        </div>

        {/* Dense 4-Column Navigation Layout */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-10 border-b border-zinc-200 dark:border-zinc-800">
          
          {/* Brand & Manifesto Column (Span 2 on mobile/tablet) */}
          <div className="col-span-2 space-y-3.5">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-7 h-7 rounded-md bg-emerald-600 dark:bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-xs font-mono">
                H
              </div>
              <span className="text-base font-semibold tracking-tight text-zinc-900 dark:text-white">
                HandsOn
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                Community Hub
              </span>
            </Link>

            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              Connect with local volunteer events, coordinate neighborhood mutual aid, form volunteer teams, and track organizer-verified impact hours.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a 
                href="https://github.com/niloydiu/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-7 h-7 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-150 ease-out"
                aria-label="GitHub Repository"
              >
                <FaGithub size={13} />
              </a>
              <a 
                href="https://www.linkedin.com/in/niloykumarmohonta000/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-7 h-7 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-150 ease-out"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={13} />
              </a>
              <a 
                href="https://x.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-150 ease-out"
                aria-label="Twitter / X"
              >
                <FaXTwitter size={13} />
              </a>
            </div>
          </div>

          {/* Column 1: Volunteering */}
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider font-mono">
              Volunteering
            </h3>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <Link href="/events" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Browse Events
                </Link>
              </li>
              <li>
                <Link href="/create-event" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Host an Event
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Impact Dashboard
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Volunteer Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Community & Teams */}
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider font-mono">
              Community
            </h3>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <Link href="/community-help" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Mutual Aid
                </Link>
              </li>
              <li>
                <Link href="/teams" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Volunteer Teams
                </Link>
              </li>
              <li>
                <Link href="/chat" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Community Chat
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Support & Donations
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Governance & Safety */}
          <div>
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3 text-xs uppercase tracking-wider font-mono">
              Trust & Safety
            </h3>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => setModalContent({ title: "Verification & Safety", content: securityContent })}
                  className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out cursor-pointer text-left"
                >
                  Safety Guidelines
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalContent({ title: "Privacy Policy", content: privacyContent })}
                  className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out cursor-pointer text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setModalContent({ title: "Community Terms", content: termsContent })}
                  className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out cursor-pointer text-left"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <Link href="/support" className="hover:text-zinc-900 dark:hover:text-white transition-colors duration-150 ease-out">
                  Support Portal
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-[11px] text-neutral-400">
          <div>
            &copy; {currentYear} HandsOn Community Platform.
          </div>

          <div className="flex items-center gap-4">
            <span>Organizer-Verified Hours</span>
            <span>WCAG AA Accessible</span>
          </div>
        </div>

      </div>

      {/* Compliance / Legal Modal */}
      {modalContent && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 shadow-2xl relative">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
              <h4 className="text-base font-semibold text-zinc-900 dark:text-white font-mono">
                {modalContent.title}
              </h4>
              <button
                type="button"
                onClick={() => setModalContent(null)}
                aria-label="Close modal"
                className="p-1 rounded-md text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.5]" />
              </button>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed font-mono">
              {modalContent.content}
            </p>

            <div className="pt-4 mt-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
              <button
                type="button"
                onClick={() => setModalContent(null)}
                className="btn-saas btn-primary !h-8 !px-4 text-xs font-mono"
              >
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
