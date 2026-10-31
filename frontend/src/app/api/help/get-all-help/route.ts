import { NextRequest, NextResponse } from "next/server";
import { SEED_MUTUAL_AID } from "@/data/handsonSeedData";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  const start = (page - 1) * limit;
  const paginatedRequests = SEED_MUTUAL_AID.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    helpRequests: SEED_MUTUAL_AID,
    data: paginatedRequests,
    total: SEED_MUTUAL_AID.length,
    page,
    limit,
    totalPages: Math.ceil(SEED_MUTUAL_AID.length / limit)
  });
}
