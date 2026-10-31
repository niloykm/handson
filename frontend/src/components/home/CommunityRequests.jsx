"use client";
import React, { useContext } from "react";
import { useRouter } from "next/navigation";
import { Appcontext } from "../../context/Appcontext";
import MutualAidCard from "../MutualAidCard";
import { SEED_MUTUAL_AID } from "../../data/handsonSeedData";
import { ChevronRight } from "lucide-react";

const CommunityRequests = () => {
  const router = useRouter();
  const { helpRequests, hasUserOfferedHelp, offerHelp } = useContext(Appcontext);

  // Guarantee at least 3 rich mutual aid cards are always displayed
  const displayRequests = (helpRequests && helpRequests.length > 0 ? helpRequests : SEED_MUTUAL_AID).slice(0, 3);

  return (
    <div className="space-y-3.5">
      {displayRequests.map((request) => {
        const requestId = request._id || request.id;
        const isOffered = hasUserOfferedHelp ? hasUserOfferedHelp(requestId) : false;

        return (
          <MutualAidCard
            key={requestId}
            request={request}
            hasOffered={isOffered}
            onOfferSubmitted={(id) => offerHelp && offerHelp(id)}
          />
        );
      })}

      <button
        onClick={() => router.push("/community-help")}
        className="w-full py-2.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors border border-zinc-200/60 dark:border-zinc-800/60 rounded-xl bg-white dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-800"
      >
        <span>View All Community Aid Requests ({helpRequests?.length || SEED_MUTUAL_AID.length})</span>
        <ChevronRight size={14} />
      </button>
    </div>
  );
};

export default CommunityRequests;
