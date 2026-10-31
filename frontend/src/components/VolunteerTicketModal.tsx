"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, MapPin, CheckCircle2, Download, QrCode, ShieldCheck, Share2, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { VolunteerTicket, saveStoredTickets, getStoredTickets } from "../data/handsonSeedData";

interface VolunteerTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: {
    id: string;
    title: string;
    date: string;
    dateDisplay?: string;
    startTime?: string;
    endTime?: string;
    location: string;
    category?: string;
    organizer?: {
      name: string;
      avatar?: string;
    };
  } | null;
  userName?: string;
  userEmail?: string;
  onTicketGenerated?: (ticket: VolunteerTicket) => void;
}

export default function VolunteerTicketModal({
  isOpen,
  onClose,
  event,
  userName = "Niloy Kumar Mohonta",
  userEmail = "niloy15-13991@diu.edu.bd",
  onTicketGenerated
}: VolunteerTicketModalProps) {
  const [downloading, setDownloading] = useState(false);
  const [ticketSaved, setTicketSaved] = useState(false);

  if (!isOpen || !event) return null;

  const eventId = event.id;
  const ticketId = `HO-${Math.abs(eventId.split("").reduce((a, b) => ((a << 5) - a) + b.charCodeAt(0), 0) % 9000 + 1000)}-TK`;
  const formattedDate = event.dateDisplay || new Date(event.date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  const timeString = event.startTime && event.endTime ? `${event.startTime} - ${event.endTime}` : "09:00 AM - 01:00 PM";

  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setTicketSaved(true);

      const newTicket: VolunteerTicket = {
        ticketId,
        eventId,
        eventTitle: event.title,
        eventDate: formattedDate,
        eventTime: timeString,
        eventLocation: event.location,
        attendeeName: userName,
        attendeeEmail: userEmail,
        category: event.category || "Community",
        issuedAt: new Date().toISOString(),
        status: "Confirmed"
      };

      const existing = getStoredTickets();
      if (!existing.some(t => t.eventId === eventId)) {
        const updated = [newTicket, ...existing];
        saveStoredTickets(updated);
        if (onTicketGenerated) onTicketGenerated(newTicket);
      }

      toast.success("Volunteer Pass saved & downloaded!");
    }, 600);
  };

  const handleDownloadIcs = () => {
    const title = event.title;
    const description = `HandsOn Volunteer Opportunity: ${event.title}. Organizer: ${event.organizer?.name || "HandsOn Partner"}. Ticket ID: ${ticketId}`;
    const location = event.location;
    
    const now = new Date();
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//HandsOn//Volunteer Platform//EN",
      "BEGIN:VEVENT",
      `UID:${ticketId}@handson.org`,
      `DTSTAMP:${now.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:${location}`,
      "STATUS:CONFIRMED",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `HandsOn-Pass-${ticketId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.info("Calendar invite downloaded (.ics)");
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Modal Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-md bg-white dark:bg-zinc-950 rounded-3xl shadow-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden z-10"
        >
          {/* Top Bar */}
          <div className="px-6 py-4 border-b border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between bg-zinc-50/60 dark:bg-zinc-900/40">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-emerald-600 dark:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center">
                H
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                Official Volunteer Pass
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-colors"
            >
              <X size={15} />
            </button>
          </div>

          {/* Ticket Body */}
          <div className="p-6 space-y-5">
            {/* Ticket Header & Category */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/40 mb-2">
                <Sparkles size={11} />
                <span>{event.category || "Community Action"}</span>
              </div>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white tracking-tight leading-snug">
                {event.title}
              </h2>
            </div>

            {/* Event Time & Venue Cards */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/60 dark:border-zinc-800/60">
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <Calendar size={13} className="text-emerald-500" />
                  <span className="text-[10px] uppercase font-semibold">Date & Time</span>
                </div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100">{formattedDate}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{timeString}</div>
              </div>

              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/60 dark:border-zinc-800/60">
                <div className="flex items-center gap-1.5 text-zinc-400 mb-1">
                  <MapPin size={13} className="text-emerald-500" />
                  <span className="text-[10px] uppercase font-semibold">Location</span>
                </div>
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 truncate">{event.location}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Check-in at gate</div>
              </div>
            </div>

            {/* Perforated Divider */}
            <div className="relative py-1">
              <div className="border-t-2 border-dashed border-zinc-200 dark:border-zinc-800" />
              <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/70" />
              <div className="absolute -right-9 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-black/70" />
            </div>

            {/* Attendee Info & QR Code Section */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-zinc-50 to-zinc-100 dark:from-emerald-950/20 dark:via-zinc-900 dark:to-zinc-900/80 border border-emerald-500/20 flex items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <ShieldCheck size={12} />
                  <span>Verified Volunteer</span>
                </span>
                <div className="font-bold text-sm text-zinc-900 dark:text-white truncate">
                  {userName}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {userEmail}
                </div>
                <div className="text-[10px] font-mono font-semibold text-zinc-400 pt-1">
                  PASS ID: <span className="text-zinc-700 dark:text-zinc-200">{ticketId}</span>
                </div>
              </div>

              {/* Realistic SVG QR Code */}
              <div className="shrink-0 p-2.5 rounded-xl bg-white dark:bg-white text-zinc-900 shadow-sm border border-zinc-200 flex flex-col items-center">
                <svg width="72" height="72" viewBox="0 0 24 24" fill="currentColor">
                  {/* Modern QR Code matrix representation */}
                  <path d="M2 2h7v7H2V2zm2 2v3h3V4H4zm5-2h6v2h-2v2h2v1h-2v2h2v-2h2v4h-2v1h2v-1h2v3h-4v2h2v1h-3v-1h-2v2h-1v-2h2v-2h-3v-1h3v-2h-3v-1h1V9h-2V7h2V5h-2V2zm1 2v1h2V4h-2zm-6 7h7v7H2v-7zm2 2v3h3v-3H4zm7-2h2v2h-2v-2zm0 3h1v2h-1v-2zm-9 6h7v7H2v-7zm2 2v3h3v-3H4zm13-8h2v2h-2v-2zm0 3h3v2h-3v-2zm0 3h2v2h-2v-2zm3-3h1v3h-1v-3zm0 4h2v2h-2v-2zm-3 2h2v2h-2v-2zm4-6h1v1h-1v-1zm-1 9h2v2h-2v-2zm-3 0h2v2h-2v-2z" />
                </svg>
                <span className="text-[8px] font-mono font-semibold text-zinc-500 mt-0.5 tracking-widest">SCAN AT VENUE</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-2 pt-1">
              <button
                onClick={handleDownload}
                disabled={downloading}
                className="btn-saas btn-primary flex-1 !h-10 text-xs justify-center"
              >
                <Download size={14} />
                <span>{downloading ? "Saving..." : ticketSaved ? "Saved to Dashboard ✓" : "Download & Save Pass"}</span>
              </button>
              <button
                onClick={handleDownloadIcs}
                className="btn-saas btn-secondary !h-10 !px-3 text-xs justify-center"
                title="Add to Calendar (.ics)"
              >
                <Calendar size={14} />
                <span className="hidden sm:inline">.ICS</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
