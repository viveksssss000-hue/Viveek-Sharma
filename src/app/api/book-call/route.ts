import { NextResponse } from "next/server";

import { storeLead } from "@/lib/crm";
import { notifyCallRequest } from "@/lib/email";
import { looksAutomated, validateCallRequest } from "@/lib/validations";

/**
 * POST /api/book-call - the booking-page contact form (28 November).
 *
 * The visitor receives nothing automatically. Their details go to the
 * business inbox with reply-to set to them, and a person replies with two
 * or three times for the call - the same hand-off pattern as the pilot
 * form, with the same anti-spam checks and the same never-lose-a-lead
 * fan-out.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = validateCallRequest(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.errors },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (looksAutomated(data)) {
    return NextResponse.json({ ok: true });
  }

  const results = await Promise.allSettled([
    notifyCallRequest(data),
    storeLead({ form: "book_call", ...data }),
  ]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error("[api/book-call] delivery step failed:", result.reason);
    }
  }

  return NextResponse.json({ ok: true });
}
