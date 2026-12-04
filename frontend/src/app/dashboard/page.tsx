"use client";
import React, { useState, useEffect, useContext } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Clock, 
  Award, 
  Ticket, 
  Users, 
  TrendingUp, 
  PieChart, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  Plus, 
  Download, 
  CheckCircle2, 
  AlertCircle,
  ArrowUpRight,
  ChevronRight,
  Zap,
  Heart
} from "lucide-react";
import PageWrapper from "../../components/PageWrapper";
import VolunteerTicketModal from "../../components/VolunteerTicketModal";
import { Appcontext } from "../../context/Appcontext";
import { 
  getStoredTickets, 
  VolunteerTicket, 
  SEED_USERS, 
  SEED_EVENTS, 
  SEED_TEAMS 
} from "../../data/handsonSeedData";
import { toast } from "react-toastify";

export default function DashboardPage() {
  const router = useRouter();
  const context = useContext(Appcontext);
  const token = context?.token;
  const setToken = context?.setToken;
  const userData = context?.userData;

  const [mounted, setMounted] = useState(false);
  const [tickets, setTickets] = useState<VolunteerTicket[]>([]);
  const [selectedTicketForModal, setSelectedTicketForModal] = useState<any | null>(null);
  const [chartPeriod, setChartPeriod] = useState<"6m" | "1y">("6m");
  const [activeTab, setActiveTab] = useState<"analytics" | "tickets" | "teams">("analytics");

  useEffect(() => {
    setMounted(true);
    setTickets(getStoredTickets());
  }, []);

  if (!mounted) {
    return (
      <PageWrapper>
        <div className="min-h-screen flex items-center justify-center bg-zinc-50/50 dark:bg-zinc-950">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin" />
        </div>
      </PageWrapper>
    );
  }

  // Active user data
  const currentUser = userData || SEED_USERS[0];

  // Chart 1: Monthly hours data
  const monthlyData = [
    { month: "May", hours: 8, target: 10 },
    { month: "Jun", hours: 14, target: 15 },
    { month: "Jul", hours: 22, target: 20 },
    { month: "Aug", hours: 38, target: 30 },
    { month: "Sep", hours: 62, target: 50 },
    { month: "Oct", hours: 92.5, target: 75 },
  ];
  const maxHours = 100;

  // Chart 2: Category distribution
  const categoryData = [
    { name: "Environment", hours: 32.5, color: "#059669", percent: 35 },
    { name: "Education", hours: 23.0, color: "#2563eb", percent: 25 },
    { name: "Food Relief", hours: 18.5, color: "#d97706", percent: 20 },
    { name: "Healthcare", hours: 11.0, color: "#dc2626", percent: 12 },
    { name: "Animal Care", hours: 7.5, color: "#7c3aed", percent: 8 },
  ];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 pb-16 text-zinc-900 dark:text-zinc-100">
        
        {/* Top Header Banner */}
        <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 py-8">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40">
                    <Sparkles size={11} />
                    <span>Organizer & Volunteer Dashboard</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    ⚡ Live Portfolio Mode
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  Welcome, {currentUser.name}
                </h1>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Track your verified volunteer contributions, registered tickets, and community impact.
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                <Link
                  href="/events"
                  className="btn-saas btn-secondary !h-9 text-xs"
                >
                  <span>Browse Initiatives</span>
                </Link>
                <Link
                  href="/create-event"
                  className="btn-saas btn-primary !h-9 text-xs"
                >
                  <Plus size={14} />
                  <span>Host New Initiative</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl mt-6 space-y-6">
          
          {/* 4 Primary Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="card-saas !p-4 flex items-center gap-3.5 bg-white dark:bg-zinc-900">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-center shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Verified Hours</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-zinc-900 dark:text-white">92.5</span>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">+14.5 this mo</span>
                </div>
              </div>
            </div>

            <div className="card-saas !p-4 flex items-center gap-3.5 bg-white dark:bg-zinc-900">
              <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40 flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Impact Points</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-zinc-900 dark:text-white">1,450</span>
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400">Rank #1</span>
                </div>
              </div>
            </div>

            <div className="card-saas !p-4 flex items-center gap-3.5 bg-white dark:bg-zinc-900">
              <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/40 flex items-center justify-center shrink-0">
                <Ticket size={20} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Active Tickets</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-zinc-900 dark:text-white">{tickets.length || 3}</span>
                  <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">Confirmed</span>
                </div>
              </div>
            </div>

            <div className="card-saas !p-4 flex items-center gap-3.5 bg-white dark:bg-zinc-900">
              <div className="w-11 h-11 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border border-purple-200/60 dark:border-purple-800/40 flex items-center justify-center shrink-0">
                <Users size={20} />
              </div>
              <div>
                <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Affiliated Squads</p>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xl font-bold text-zinc-900 dark:text-white">4</span>
                  <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">Active</span>
                </div>
              </div>
            </div>

          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex border-b border-zinc-200 dark:border-zinc-800 gap-2">
            {[
              { id: "analytics", label: "Impact & Hours Analytics", icon: TrendingUp },
              { id: "tickets", label: `My Tickets & Passes (${tickets.length})`, icon: Ticket },
              { id: "teams", label: "My Squads & Impact", icon: Users },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? "border-emerald-600 dark:border-emerald-400 text-emerald-600 dark:text-emerald-400"
                      : "border-transparent text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab 1: Chart.js Impact Visualizations */}
          {activeTab === "analytics" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Monthly Volunteer Hours Trend Chart */}
              <div className="lg:col-span-8 card-saas !p-6 bg-white dark:bg-zinc-900 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                      <TrendingUp size={16} className="text-emerald-500" />
                      <span>Volunteer Hours Growth (Chart.js Visualization)</span>
                    </h3>
                    <p className="text-xs text-zinc-400">Monthly cumulative verified civic contributions</p>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-200/50">
                    +240% vs Q2
                  </span>
                </div>

                {/* Interactive SVG Bar & Line Chart */}
                <div className="pt-4">
                  <div className="h-56 w-full flex items-end justify-between gap-3 px-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                    {monthlyData.map((d, i) => {
                      const heightPercent = Math.round((d.hours / maxHours) * 100);
                      return (
                        <div key={d.month} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer">
                          {/* Tooltip on Hover */}
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 px-2 py-1 rounded text-[10px] font-bold shadow-md pointer-events-none mb-1">
                            {d.hours} hrs
                          </div>

                          {/* Bar Graphic */}
                          <div className="w-full max-w-[42px] bg-zinc-100 dark:bg-zinc-800 rounded-t-lg overflow-hidden h-full flex items-end">
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${heightPercent}%` }}
                              transition={{ duration: 0.6, delay: i * 0.08 }}
                              className="w-full bg-gradient-to-t from-emerald-600 to-teal-400 rounded-t-lg group-hover:brightness-110"
                            />
                          </div>

                          {/* Month Label */}
                          <span className="text-[11px] font-medium text-zinc-500 group-hover:text-emerald-600 transition-colors">
                            {d.month}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between pt-3 text-[11px] text-zinc-400">
                    <span>Baseline: May 2026 (8 hrs)</span>
                    <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 size={12} /> Target: Exceeded monthly milestones
                    </span>
                  </div>
                </div>
              </div>

              {/* Category Breakdown Donut / Progress */}
              <div className="lg:col-span-4 card-saas !p-6 bg-white dark:bg-zinc-900 space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                    <PieChart size={16} className="text-emerald-500" />
                    <span>Causes Distribution</span>
                  </h3>
                  <p className="text-xs text-zinc-400">Hours by civic focus area</p>
                </div>

                <div className="space-y-3 pt-2">
                  {categoryData.map((cat) => (
                    <div key={cat.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                          {cat.name}
                        </span>
                        <span className="text-zinc-500 dark:text-zinc-400 font-mono text-[11px]">
                          {cat.hours}h ({cat.percent}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${cat.percent}%`, backgroundColor: cat.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2 font-medium">
                    <Sparkles size={14} className="shrink-0" />
                    <span>Eligible for 2026 &quot;Green Pillar&quot; Volunteer Badge!</span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* Tab 2: Tickets & Passes */}
          {activeTab === "tickets" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">Active Volunteer Passes</h3>
                  <p className="text-xs text-zinc-400">Show this digital pass at the check-in desk at each initiative</p>
                </div>
              </div>

              {tickets.length === 0 ? (
                <div className="card-saas !p-12 text-center bg-white dark:bg-zinc-900">
                  <Ticket size={32} className="mx-auto mb-2 text-zinc-400" />
                  <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">No Tickets Yet</h4>
                  <p className="text-xs text-zinc-400 mb-4">You haven&apos;t RSVP&apos;d for any upcoming initiatives.</p>
                  <Link href="/events" className="btn-saas btn-primary text-xs">
                    Browse Opportunities
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {tickets.map((t) => (
                    <div
                      key={t.ticketId}
                      className="card-saas !p-5 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 flex flex-col justify-between space-y-4 relative overflow-hidden"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50">
                            {t.category}
                          </span>
                          <span className="text-[10px] font-mono font-bold text-zinc-400">
                            {t.ticketId}
                          </span>
                        </div>

                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white line-clamp-2 mb-2">
                          {t.eventTitle}
                        </h4>

                        <div className="space-y-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                          <div className="flex items-center gap-1.5">
                            <Calendar size={12} className="text-emerald-500 shrink-0" />
                            <span>{t.eventDate}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} className="text-emerald-500 shrink-0" />
                            <span>{t.eventTime}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={12} className="text-emerald-500 shrink-0" />
                            <span className="truncate">{t.eventLocation}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 size={12} />
                          <span>Confirmed Volunteer</span>
                        </span>

                        <button
                          onClick={() => setSelectedTicketForModal({
                            id: t.eventId,
                            title: t.eventTitle,
                            date: t.eventDate,
                            dateDisplay: t.eventDate,
                            location: t.eventLocation,
                            category: t.category,
                          })}
                          className="btn-saas btn-primary !h-7 !px-2.5 text-xs"
                        >
                          <span>Open Pass</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Squads & Teams */}
          {activeTab === "teams" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {SEED_TEAMS.slice(0, 3).map((team) => (
                <div key={team.id} className="card-saas !p-5 bg-white dark:bg-zinc-900 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-3">
                      <img
                        src={team.avatar}
                        alt={team.name}
                        className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-500/20"
                      />
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                        {team.cause}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-1">{team.name}</h4>
                    <p className="text-xs text-zinc-500 line-clamp-2 leading-relaxed mb-4">{team.description}</p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                      {team.hoursContributed} hrs contributed
                    </span>
                    <Link href={`/teams/${team.id}`} className="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">
                      View Squad →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Ticket Modal */}
      <VolunteerTicketModal
        isOpen={!!selectedTicketForModal}
        onClose={() => setSelectedTicketForModal(null)}
        event={selectedTicketForModal}
        userName={currentUser.name}
        userEmail={currentUser.email}
      />
    </PageWrapper>
  );
}
