"use client";
import React, { useEffect, useRef, useState } from "react";
import { SeedEvent, SEED_EVENTS } from "../data/handsonSeedData";
import VolunteerTicketModal from "./VolunteerTicketModal";
import { MapPin, Calendar, Users, Ticket, Layers } from "lucide-react";

interface MapExplorerProps {
  events?: SeedEvent[] | any[];
  center?: [number, number];
  zoom?: number;
  height?: string;
  onSelectEvent?: (event: SeedEvent) => void;
}

export default function MapExplorer({
  events = SEED_EVENTS,
  center = [23.7808, 90.3995], // Dhaka center
  zoom = 12,
  height = "520px",
  onSelectEvent
}: MapExplorerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const [selectedEventForTicket, setSelectedEventForTicket] = useState<SeedEvent | null>(null);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");

  const categories = ["All", "Environment", "Education", "Food", "Healthcare", "Animals", "Community"];

  const filteredEvents = activeCategoryFilter === "All"
    ? events
    : events.filter((e) => (e.category || "").toLowerCase() === activeCategoryFilter.toLowerCase());

  useEffect(() => {
    if (typeof window === "undefined" || !mapContainerRef.current) return;

    // Check if Leaflet is ready or wait briefly
    const initLeaflet = () => {
      const L = (window as any).L;
      if (!L) {
        setTimeout(initLeaflet, 200);
        return;
      }

      if (!mapInstanceRef.current) {
        mapInstanceRef.current = L.map(mapContainerRef.current, {
          zoomControl: true,
          scrollWheelZoom: false
        }).setView(center, zoom);

        L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
          attribution: '&copy; <a href="https://carto.com/">CARTO</a> & OpenStreetMap',
          maxZoom: 19
        }).addTo(mapInstanceRef.current);
      } else {
        mapInstanceRef.current.invalidateSize();
      }

      // Clear existing markers
      markersRef.current.forEach((m) => mapInstanceRef.current.removeLayer(m));
      markersRef.current = [];

      // Add pins for events
      filteredEvents.forEach((ev: SeedEvent) => {
        const coords: [number, number] = ev.coordinates || [23.7461 + (Math.random() - 0.5) * 0.08, 90.3742 + (Math.random() - 0.5) * 0.08];

        const categoryIcon = ev.categoryIcon || "📍";
        const customIcon = L.divIcon({
          className: "handson-map-marker",
          html: `
            <div style="
              width: 38px;
              height: 38px;
              background: #059669;
              border: 3px solid #ffffff;
              box-shadow: 0 4px 12px rgba(0,0,0,0.25);
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 16px;
              cursor: pointer;
              transition: transform 0.2s ease;
            ">
              ${categoryIcon}
            </div>
          `,
          iconSize: [38, 38],
          iconAnchor: [19, 19]
        });

        const popupHtml = `
          <div style="font-family: inherit; width: 220px; padding: 0; overflow: hidden; border-radius: 12px;">
            <div style="position: relative; height: 100px; width: 100%;">
              <img src="${ev.thumbnail || ev.image}" style="width: 100%; height: 100%; object-fit: cover;" />
              <div style="position: absolute; top: 6px; left: 6px; background: rgba(0,0,0,0.7); color: #fff; font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 9999px;">
                ${ev.category || 'Event'}
              </div>
            </div>
            <div style="padding: 10px;">
              <h4 style="margin: 0 0 4px 0; font-size: 12.5px; font-weight: 700; line-height: 1.3; color: #18181b;">${ev.title}</h4>
              <p style="margin: 0 0 6px 0; font-size: 11px; color: #71717a;">${ev.dateDisplay || ev.location}</p>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 10.5px; font-weight: 600; color: #059669;">
                <span>${ev.spotsFilled || 18}/${ev.spotsTotal || 25} Spots Filled</span>
              </div>
              <button id="map-btn-${ev.id}" style="
                width: 100%;
                background: #059669;
                color: #ffffff;
                border: none;
                padding: 6px 10px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: 600;
                cursor: pointer;
              ">
                Get Volunteer Ticket 🎟️
              </button>
            </div>
          </div>
        `;

        const marker = L.marker(coords, { icon: customIcon })
          .addTo(mapInstanceRef.current)
          .bindPopup(popupHtml, { maxWidth: 260, minWidth: 220 });

        marker.on("popupopen", () => {
          const btn = document.getElementById(`map-btn-${ev.id}`);
          if (btn) {
            btn.onclick = () => {
              setSelectedEventForTicket(ev);
              if (onSelectEvent) onSelectEvent(ev);
            };
          }
        });

        markersRef.current.push(marker);
      });
    };

    initLeaflet();
  }, [filteredEvents, center, zoom]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm bg-zinc-100 dark:bg-zinc-900">
      {/* Category Filter Pills on Top of Map */}
      <div className="absolute top-4 left-4 right-4 z-[400] flex items-center justify-between pointer-events-none gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto p-1.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/60 dark:border-zinc-800/60 shadow-md pointer-events-auto max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategoryFilter(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeCategoryFilter === cat
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/60 dark:border-zinc-800/60 shadow-md pointer-events-auto text-xs font-semibold text-zinc-700 dark:text-zinc-200">
          <MapPin size={13} className="text-emerald-500" />
          <span>{filteredEvents.length} Active Pins</span>
        </div>
      </div>

      {/* Map Container Element */}
      <div
        ref={mapContainerRef}
        style={{ height }}
        className="w-full z-10"
      />

      {/* Modal for Instant Ticket Generation from Map */}
      <VolunteerTicketModal
        isOpen={!!selectedEventForTicket}
        onClose={() => setSelectedEventForTicket(null)}
        event={selectedEventForTicket}
      />
    </div>
  );
}
