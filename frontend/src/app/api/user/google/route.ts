import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const getBackendBase = () =>
  (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/$/, "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const token = body?.token;
  if (!token || typeof token !== "string") {
    return NextResponse.json(
      { success: false, message: "Google token is required" },
      { status: 400 }
    );
  }

  const backend = getBackendBase();
  if (!backend) {
    return NextResponse.json(
      { success: false, message: "Google authentication requires configured backend service" },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(`${backend}/api/user/google`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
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
