import { NextResponse } from "next/server";
import { addWaitlist } from "@/lib/gate-store";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: { email?: string; stage?: string; priceSignal?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = (body.email ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  const stage = ["1", "2", "3"].includes(body.stage ?? "") ? body.stage : undefined;
  const priceSignal = ["yes", "maybe", "no"].includes(body.priceSignal ?? "")
    ? body.priceSignal
    : undefined;
  try {
    const { already } = await addWaitlist({ email, stage, priceSignal });
    return NextResponse.json({ ok: true, already });
  } catch {
    return NextResponse.json(
      { error: "Could not save right now. Please try again later." },
      { status: 503 },
    );
  }
}
