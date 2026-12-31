import { NextResponse } from "next/server";

import { openDataRoom } from "@/lib/api/data-room-link";
import {
  checkRateLimit,
  clientIpFromHeaders,
  rateLimitHeaders,
} from "@/lib/security/rate-limit";

const RATE_LIMIT = { limit: 10, windowMs: 300_000 };

const ERRORS = {
  link: {
    status: 410,
    error: "That link has expired or was already used. Ask for a new one.",
  },
  unavailable: {
    status: 502,
    error: "The data room isn't available right now. Please try again later.",
  },
} as const;

/**
 * POST /api/data-room/verify: swap a one-time link for the documents.
 *
 * POST, and only when the visitor presses a button: company mail filters open
 * every link in a message, and a GET would let them use it up first.
 */
export async function POST(request: Request) {
  const ip = clientIpFromHeaders(request.headers);
  const limit = await checkRateLimit(`data-room-verify:${ip}`, RATE_LIMIT);
  const headers = rateLimitHeaders(limit);
  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    token?: unknown;
  } | null;
  const result = await openDataRoom(body?.token);
  if (!result.ok) {
    const { status, error } = ERRORS[result.reason];
    return NextResponse.json({ error }, { status, headers });
  }
  return NextResponse.json({ documents: result.documents }, { headers });
}
