"use client";
import React, { useContext, useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Appcontext } from "../../context/Appcontext";
import { motion, AnimatePresence } from "framer-motion";
import Pagination from "../../components/Pagination";
import EventCard from "../../components/EventCard";
import MapExplorer from "../../components/MapExplorer";
import { Search, Filter, Plus, LayoutGrid, Map as MapIcon, X } from "lucide-react";
import PageWrapper from "../../components/PageWrapper";
import { SEED_EVENTS, SeedEvent } from "../../data/handsonSeedData";

function Events() {
  const {
    events,
    userData,
    isLoggedIn,
    joinEvent
  } = useContext(Appcontext);

  const [mounted, setMounted] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    location: "",
    showMyEvents: false,
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery, viewMode]);

  // Use full seed dataset if events array is empty or cold
  const activeEvents = useMemo(() => {
    return events && events.length > 0 ? events : SEED_EVENTS;
  }, [events]);

  const filteredEvents = useMemo(() => {
    return activeEvents.filter((event: any) => {
      const title = (event.title || "").toLowerCase();
      const location = (event.location || event.neighborhood || "").toLowerCase();
      const query = searchQuery.toLowerCase().trim();

      const matchesSearch = !query || title.includes(query) || location.includes(query);
      const matchesCategory = !filters.category || (event.category || "").toLowerCase() === filters.category.toLowerCase();
      const matchesLocation = !filters.location || location.includes(filters.location.toLowerCase());

      const userId = userData?._id || userData?.id;
      const matchesMyEvents = !filters.showMyEvents ||
        event.participants?.some((p: any) => (typeof p === "object" ? (p._id || p.id) : p) === userId) ||
        (typeof event.creator === "object" ? (event.creator._id || event.creator.id) : event.creator) === userId;

      return matchesSearch && matchesCategory && matchesLocation && matchesMyEvents;
    });
  }, [activeEvents, searchQuery, filters, userData]);

  const totalPages = Math.ceil(filteredEvents.length / pageSize);
  const paginatedEvents = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEvents.slice(start, start + pageSize);
  }, [filteredEvents, currentPage, pageSize]);

  return (
    <PageWrapper>
      <div className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 pb-16 text-zinc-900 dark:text-zinc-100">
        
        {/* Header */}
        <div className="border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white dark:bg-zinc-900/60 py-8">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Volunteer Opportunities & Initiatives
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-0.5">
                Explore local community events, claim your volunteer pass, or launch your own neighborhood action.
              </p>
            </div>
            
            <div className="flex items-center gap-2.5">
              {/* Grid vs Map View Toggle */}
              <div className="flex items-center p-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-700/60">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid size={14} />
                  <span>Grid</span>
                </button>
                <button
                  onClick={() => setViewMode("map")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === "map"
                      ? "bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <MapIcon size={14} />
                  <span>Map</span>
                </button>
              </div>

              {mounted && isLoggedIn && (
                <Link
                  href="/create-event"
                  className="btn-saas btn-primary !h-9 text-xs shrink-0"
                >
                  <Plus size={14} />
                  <span>Host Initiative</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl mt-6">
          
          {/* Search & Filter Bar */}
          <div className="card-saas !p-4 mb-6 flex flex-col md:flex-row gap-3 items-center">
            <div className="relative w-full md:flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={14} />
              <input
                type="text"
                placeholder="Search initiatives by title, topic, or neighborhood..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-saas !h-9 pl-8 text-xs"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2.5 w-full md:w-auto">
              <select
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="input-saas !h-9 text-xs w-auto cursor-pointer"
              >
                <option value="">All Categories</option>
                <option value="Environment">Environment</option>
                <option value="Education">Education</option>
                <option value="Food">Food Relief</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Animals">Animal Welfare</option>
                <option value="Elderly">Elderly Mentoring</option>
                <option value="Disaster Relief">Disaster Relief</option>
                <option value="Community">Community</option>
              </select>

              <input
                type="text"
                placeholder="Neighborhood"
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                className="input-saas !h-9 text-xs w-32"
              />

              {mounted && isLoggedIn && (
                <button
                  onClick={() => setFilters({ ...filters, showMyEvents: !filters.showMyEvents })}
                  className={`btn-saas !h-9 text-xs ${
                    filters.showMyEvents ? "btn-primary" : "btn-secondary"
                  }`}
                >
                  My Schedule
                </button>
              )}
            </div>
          </div>

          {/* Interactive Views */}
          {viewMode === "map" ? (
            <div className="space-y-4">
              <MapExplorer
                events={filteredEvents}
                height="620px"
              />
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="card-saas !p-12 text-center bg-white dark:bg-zinc-900">
              <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-3 text-zinc-400">
                <Filter size={18} />
              </div>
              <h3 className="text-base font-semibold text-zinc-900 dark:text-white mb-1">
                No initiatives match your filters
              </h3>
              <p className="text-zinc-500 text-xs mb-4">
                Try clearing your search query or choosing a different category.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilters({ category: "", location: "", showMyEvents: false });
                }}
                className="btn-saas btn-secondary !h-8 text-xs"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {paginatedEvents.map((event: any) => {
                    const eventId = event._id || event.id;
                    const userId = userData?._id || userData?.id;
                    const isJoined = event.participants?.some(
                      (p: any) => (typeof p === "object" ? (p._id || p.id) : p) === userId
                    );

                    return (
                      <EventCard
                        key={eventId}
                        event={event}
                        isJoined={isJoined}
                        onJoinToggle={(id) => joinEvent && joinEvent(id)}
                      />
                    );
                  })}
                </motion.div>
              </AnimatePresence>

              {totalPages > 1 && (
                <div className="mt-8">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </PageWrapper>
  );
}

export default Events;
