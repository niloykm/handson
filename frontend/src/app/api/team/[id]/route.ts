import { NextResponse } from "next/server";
import { SEED_TEAMS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const team = SEED_TEAMS.find((t) => t.id === id || (t as any)._id === id);
  if (team) {
    return NextResponse.json({ success: true, team });
  }
  return NextResponse.json({ success: true, team: SEED_TEAMS[0] });
}
