import { NextResponse } from "next/server";
import { SEED_TEAMS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET() {
  const leaderboard = [...SEED_TEAMS].sort((a, b) => b.hoursContributed - a.hoursContributed);
  return NextResponse.json({
    success: true,
    teams: leaderboard
  });
}
