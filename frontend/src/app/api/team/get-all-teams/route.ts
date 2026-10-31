import { NextResponse } from "next/server";
import { SEED_TEAMS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    success: true,
    teams: SEED_TEAMS
  });
}
