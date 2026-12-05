import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const getBackendBase = () =>
  (process.env.BACKEND_URL || process.env.NEXT_PUBLIC_BACKEND_URL || "").replace(/\/$/, "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";

  if (!name || !email || !password) {
    return NextResponse.json(
      { success: false, message: "Name, email, and password are required" },
      { status: 400 }
    );
  }

  const backend = getBackendBase();
  if (!backend) {
    return NextResponse.json(
      { success: false, message: "Authentication backend is not configured" },
      { status: 503 }
    );
  }

  try {
    const upstream = await fetch(`${backend}/api/user/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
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
