"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, User, Clock, Heart, ShieldCheck, CheckCircle2, X, MessageSquare, Send, Sparkles } from "lucide-react";
import { toast } from "react-toastify";
import { SeedMutualAid, getStoredMutualAid, saveStoredMutualAid } from "../data/handsonSeedData";

interface MutualAidCardProps {
  request: SeedMutualAid | any;
  hasOffered?: boolean;
  onOfferSubmitted?: (requestId: string) => void;
}

export default function MutualAidCard({
  request,
  hasOffered: initialHasOffered = false,
  onOfferSubmitted
}: MutualAidCardProps) {
  const [hasOffered, setHasOffered] = useState(initialHasOffered);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [offerNote, setOfferNote] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localOffers, setLocalOffers] = useState(request.offers || 0);

  const requestId = request._id || request.id;
  const requester = request.requester || {
    name: request.createdBy?.name || "Community Neighbor",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    verificationBadge: "✓ Phone & ID Verified",
    isVerified: true
  };

  const urgency = request.urgencyLevel || "medium";
  const urgencyLabel = request.urgencyLabel || (
    urgency === "urgent" ? "🔴 Urgent — Needed Today" :
    urgency === "medium" ? "🟡 Needed This Week" :
    "🟢 Flexible Schedule"
  );

  const handleOpenDrawer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDrawerOpen(true);
  };

  const handleSubmitOffer = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setHasOffered(true);
      setLocalOffers((prev: number) => prev + 1);
      setIsDrawerOpen(false);

      // Persist in localStorage
      const allRequests = getStoredMutualAid();
      const updated = allRequests.map((r) => {
        if (r.id === requestId || (r as any)._id === requestId) {
          return { ...r, offers: (r.offers || 0) + 1 };
        }
        return r;
      });
      saveStoredMutualAid(updated);

      if (onOfferSubmitted) onOfferSubmitted(requestId);
      toast.success("Offer sent! The requester has received your contact details.");
    }, 500);
  };

  return (
    <>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="card-saas flex flex-col justify-between gap-3 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-emerald-500/40 hover:shadow-md transition-all relative overflow-hidden"
      >
        <div>
          {/* Top Bar: Urgency, Distance, Offers */}
          <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                  urgency === "urgent"
                    ? "bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200/60 dark:border-rose-800/50"
                    : urgency === "medium"
                    ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200/60 dark:border-amber-800/50"
                    : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200/60 dark:border-emerald-800/50"
                }`}
              >
                {urgencyLabel}
              </span>

              {request.distance && (
                <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/70 px-2 py-0.5 rounded-full">
                  <MapPin size={10} className="text-emerald-500" />
                  <span>{request.distance}</span>
                </span>
              )}
            </div>

            <div className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md">
              {localOffers} {localOffers === 1 ? "Offer" : "Offers"}
            </div>
          </div>

          {/* Request Title */}
          <h3 className="text-sm md:text-[15px] font-bold text-zinc-900 dark:text-white leading-snug mb-1.5 line-clamp-2">
            {request.title}
          </h3>

          {/* Description */}
          <p className="text-zinc-600 dark:text-zinc-400 text-xs line-clamp-2 leading-relaxed mb-3">
            {request.description}
          </p>
        </div>

        {/* Footer: Requester avatar + verification & Offer Button */}
        <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800/60 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={requester.avatar || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"}
              alt={requester.name}
              className="w-6 h-6 rounded-full object-cover shrink-0 ring-1 ring-emerald-500/30"
            />
            <div className="min-w-0">
              <div className="font-semibold text-zinc-900 dark:text-white text-xs truncate flex items-center gap-1">
                <span>{requester.name}</span>
                <ShieldCheck size={12} className="text-emerald-500 shrink-0" />
              </div>
              <div className="text-[10px] text-zinc-400 truncate">
                {requester.verificationBadge || "Verified Resident"}
              </div>
            </div>
          </div>

          <button
            onClick={handleOpenDrawer}
            className={`btn-saas !h-8 !px-3 text-xs shrink-0 ${
              hasOffered
                ? "btn-outline border-emerald-500/40 text-emerald-600 dark:text-emerald-400 bg-emerald-50/20"
                : "btn-primary"
            }`}
          >
            <Heart size={12} className={hasOffered ? "fill-emerald-500 text-emerald-500" : ""} />
            <span>{hasOffered ? "Help Offered ✓" : "Lend Hand"}</span>
          </button>
        </div>
      </motion.div>

      {/* Offer Help Modal / Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-md bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 p-6 z-10 space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold text-xs">
                    🤝
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white">Offer Direct Mutual Aid</h3>
                    <p className="text-[11px] text-zinc-400">Coordinate directly with {requester.name}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-7 h-7 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400 hover:text-zinc-600 dark:hover:text-white flex items-center justify-center"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Request mini summary */}
              <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/60 dark:border-zinc-800/60 text-xs space-y-1">
                <div className="font-semibold text-zinc-900 dark:text-zinc-100 line-clamp-1">{request.title}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-emerald-500" />
                    <span>{request.location}</span>
                  </span>
                  <span>•</span>
                  <span>{request.distance || "Neighborhood"}</span>
                </div>
              </div>

              <form onSubmit={handleSubmitOffer} className="space-y-3.5 text-xs">
                <div className="space-y-1">
                  <label className="font-medium text-zinc-700 dark:text-zinc-300">Your Message or Availability</label>
                  <textarea
                    rows={3}
                    required
                    value={offerNote}
                    onChange={(e) => setOfferNote(e.target.value)}
                    placeholder="e.g. Hi, I have a car and can help deliver the meals today at 4 PM..."
                    className="input-saas !h-auto py-2 text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-medium text-zinc-700 dark:text-zinc-300">Your Contact Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+880 1711-000000"
                    className="input-saas !h-9 text-xs"
                  />
                </div>

                <div className="p-3 rounded-lg bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/20 text-[11px] text-zinc-600 dark:text-zinc-300 flex items-start gap-2">
                  <ShieldCheck size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>HandsOn verifies phone numbers for safety. Your information will only be shared with verified requester {requester.name}.</span>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsDrawerOpen(false)}
                    className="btn-saas btn-secondary !h-9 text-xs flex-1 justify-center"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-saas btn-primary !h-9 text-xs flex-1 justify-center"
                  >
                    <Send size={13} />
                    <span>{submitting ? "Transmitting..." : "Send Offer"}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
