"use client";
import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, Clock, CheckCircle2, Ticket, ArrowRight, ShieldCheck, Users } from "lucide-react";
import VolunteerTicketModal from "./VolunteerTicketModal";
import { SeedEvent, getStoredEvents, saveStoredEvents, getStoredTickets, saveStoredTickets, VolunteerTicket } from "../data/handsonSeedData";

interface EventCardProps {
  event: SeedEvent | any;
  isJoined?: boolean;
  onJoinToggle?: (eventId: string, ticket?: VolunteerTicket) => void;
  showTicketModalImmediately?: boolean;
}

export default function EventCard({
  event,
  isJoined: initialIsJoined = false,
  onJoinToggle,
  showTicketModalImmediately = false
}: EventCardProps) {
  const [isJoined, setIsJoined] = useState(initialIsJoined);
  const [isTicketModalOpen, setIsTicketModalOpen] = useState(showTicketModalImmediately);

  const eventId = event._id || event.id;
  const spotsFilled = event.spotsFilled ?? (event.participants?.length || 18);
  const spotsTotal = event.spotsTotal || event.maxParticipants || 25;
  const progressPercent = Math.min(Math.round((spotsFilled / spotsTotal) * 100), 100);
  const isFull = spotsFilled >= spotsTotal;

  const thumbnail = event.thumbnail || event.image || "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80";
  const dateFormatted = event.dateDisplay || (event.date ? new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "Upcoming");
  const timeFormatted = event.startTime ? `${event.startTime}` : "09:00 AM";

  // Stacked attendee avatars
  const attendeeAvatars = event.participants && Array.isArray(event.participants)
    ? event.participants.slice(0, 4).map((p: any) => typeof p === "object" ? (p.avatar || p.image || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80") : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80")
    : [
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
      ];

  const handleActionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsTicketModalOpen(true);
  };

  const handleTicketGenerated = (ticket: VolunteerTicket) => {
    setIsJoined(true);
    if (onJoinToggle) onJoinToggle(eventId, ticket);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="group card-saas !p-0 flex flex-col justify-between overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-emerald-500/50 dark:hover:border-emerald-500/40 hover:shadow-lg transition-all"
      >
        <div>
          {/* 16:9 Photography Thumbnail with Overlays */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
            <img
              src={thumbnail}
              alt={event.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

            {/* Top-Left: Category Badge */}
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/90 dark:bg-zinc-900/90 text-zinc-900 dark:text-white backdrop-blur-md shadow-xs border border-white/20 dark:border-zinc-700/50">
                <span>{event.categoryIcon || "🌱"}</span>
                <span>{event.category || "Community"}</span>
              </span>
            </div>

            {/* Top-Right: Date & Time Pill */}
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/60 text-white backdrop-blur-md border border-white/10">
                <Calendar size={11} className="text-emerald-400" />
                <span>{dateFormatted}</span>
              </span>
            </div>

            {/* Bottom-Left: Location Pill */}
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px]">
              <span className="flex items-center gap-1 truncate font-medium drop-shadow-sm">
                <MapPin size={12} className="text-emerald-400 shrink-0" />
                <span className="truncate">{event.neighborhood || event.location}</span>
              </span>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-4 space-y-3">
            {/* Title */}
            <h3 className="text-[15px] font-bold text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1 leading-snug">
              {event.title}
            </h3>

            {/* Description */}
            <p className="text-zinc-600 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed">
              {event.description}
            </p>

            {/* Organizer Row */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={event.organizer?.avatar || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"}
                  alt={event.organizer?.name || "Organizer"}
                  className="w-5 h-5 rounded-full object-cover shrink-0 ring-1 ring-emerald-500/20"
                />
                <span className="text-[11px] font-medium text-zinc-700 dark:text-zinc-300 truncate">
                  {event.organizer?.name || "Verified Organizer"}
                </span>
                <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
              </div>
              <div className="text-[11px] text-zinc-400 shrink-0">
                {timeFormatted}
              </div>
            </div>

            {/* Capacity Progress Bar & Stacked Avatars */}
            <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800/60 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-1.5 font-medium text-zinc-600 dark:text-zinc-400">
                  <Users size={12} className="text-zinc-400" />
                  <span>
                    <strong className="text-zinc-900 dark:text-white font-semibold">{spotsFilled}</strong> / {spotsTotal} Joined
                  </span>
                </div>

                {/* Stacked mini avatars */}
                <div className="flex -space-x-1.5 overflow-hidden">
                  {attendeeAvatars.map((avatar, idx) => (
                    <img
                      key={idx}
                      src={avatar}
                      alt="Volunteer"
                      className="inline-block h-4 w-4 rounded-full ring-1 ring-white dark:ring-zinc-900 object-cover"
                    />
                  ))}
                  {spotsFilled > attendeeAvatars.length && (
                    <span className="inline-flex items-center justify-center h-4 px-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-[9px] font-bold text-zinc-500 ring-1 ring-white dark:ring-zinc-900">
                      +{spotsFilled - attendeeAvatars.length}
                    </span>
                  )}
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    progressPercent >= 100 ? "bg-amber-500" : "bg-emerald-500"
                  }`}
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 pt-0 flex items-center gap-2">
          <Link
            href={`/events/${eventId}`}
            className="btn-saas btn-secondary !h-9 text-xs flex-1 justify-center"
          >
            Details
          </Link>
          <button
            onClick={handleActionClick}
            className={`btn-saas !h-9 text-xs flex-1 justify-center ${
              isJoined
                ? "btn-outline border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-50/20"
                : "btn-primary"
            }`}
          >
            <Ticket size={13} />
            <span>{isJoined ? "View Pass ✓" : isFull ? "Waitlist" : "Get Ticket"}</span>
          </button>
        </div>
      </motion.div>

      {/* Volunteer Pass / Ticket Modal */}
      <VolunteerTicketModal
        isOpen={isTicketModalOpen}
        onClose={() => setIsTicketModalOpen(false)}
        event={event}
        onTicketGenerated={handleTicketGenerated}
      />
    </>
  );
}
