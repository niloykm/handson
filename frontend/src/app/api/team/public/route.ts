import { NextRequest, NextResponse } from "next/server";
import { SEED_TEAMS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "6", 10);

  const start = (page - 1) * limit;
  const paginatedTeams = SEED_TEAMS.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    teams: SEED_TEAMS,
    data: paginatedTeams,
    total: SEED_TEAMS.length,
    page,
    limit,
    totalPages: Math.ceil(SEED_TEAMS.length / limit)
  });
}
