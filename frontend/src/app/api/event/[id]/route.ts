import { NextResponse } from "next/server";
import { SEED_EVENTS } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = SEED_EVENTS.find((e) => e.id === id || (e as any)._id === id);
  if (event) {
    return NextResponse.json({ success: true, event });
  }
  return NextResponse.json({ success: true, event: SEED_EVENTS[0] });
}
