import { NextResponse } from "next/server";
import { SEED_EVENTS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    success: true,
    events: SEED_EVENTS
  });
}
