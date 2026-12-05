import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const getBackendBase = () =>
  (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/$/, "");

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ") || !authHeader.slice(7).trim()) {
    return NextResponse.json(
      { success: false, message: "Authorization token required" },
      { status: 401 }
    );
  }

  const backend = getBackendBase();
  if (!backend) {
    return NextResponse.json(
      { success: false, message: "Authentication requires backend service" },
      { status: 401 }
    );
  }

  try {
    const upstream = await fetch(`${backend}/api/user/profile`, {
      method: "GET",
      headers: { Authorization: authHeader },
      cache: "no-store",
    });
    const data = await upstream.json().catch(() => ({ success: false, message: "Invalid backend response" }));
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Backend service unavailable" },
      { status: 502 }
    );
  }
}

export async function PUT(request: Request) {
  const authHeader = request.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ") || !authHeader.slice(7).trim()) {
    return NextResponse.json(
      { success: false, message: "Authorization token required" },
      { status: 401 }
    );
  }

  const backend = getBackendBase();
  if (!backend) {
    return NextResponse.json(
      { success: false, message: "Authentication requires backend service" },
      { status: 401 }
    );
  }

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 });
    }

    const upstream = await fetch(`${backend}/api/user/profile`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify(body),
    });
    const data = await upstream.json().catch(() => ({ success: false, message: "Invalid backend response" }));
    return NextResponse.json(data, { status: upstream.status });
  } catch {
    return NextResponse.json(
      { success: false, message: "Backend service unavailable" },
      { status: 502 }
    );
  }
}
