"use client";
import React, { useContext } from "react";
import { Appcontext } from "../../context/Appcontext";
import EventCard from "../EventCard";
import { SEED_EVENTS } from "../../data/handsonSeedData";

const FeaturedEvents = () => {
  const { events, userData, joinEvent } = useContext(Appcontext);

  // Guarantee at least 3 rich featured events are always displayed
  const displayEvents = (events && events.length > 0 ? events : SEED_EVENTS).slice(0, 3);
  const userId = userData?._id || userData?.id;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {displayEvents.map((event) => {
        const eventId = event._id || event.id;
        const isJoined = event.participants?.some(
          (p) => (typeof p === "object" ? (p._id || p.id) : p) === userId
        );

        return (
          <EventCard
            key={eventId}
            event={event}
            isJoined={isJoined}
            onJoinToggle={(id) => joinEvent(id)}
          />
        );
      })}
    </div>
  );
};

export default FeaturedEvents;
