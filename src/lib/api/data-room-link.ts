import { createHash, randomBytes } from "node:crypto";

import { env } from "@/env";
import {
  type DataRoomAccessResult,
  type DataRoomRequestInput,
  LINK_TTL_MINUTES,
  signDocuments,
  storeDataRoomRequest,
} from "@/lib/api/data-room";
import { sendEmail } from "@/lib/email/send";
import { siteConfig } from "@/lib/seo/site";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

/**
 * Email verification for the data room (security audit M-01). Server only.
 *
 * With it on, the form emails a one-time link and the documents are signed only
 * when that link is used. Off by default: it needs an email provider and a
 * migration first (docs/deployment/data-room-storage.md). Once on, it fails
 * closed: if the email can't be sent, the room stays shut.
 */
export function isEmailCheckOn(): boolean {
  return env.DATA_ROOM_VERIFY_EMAIL === "true";
}

/** 32 random bytes, base64url. */
const TOKEN_PATTERN = /^[\w-]{43}$/;

const hash = (token: string) =>
  createHash("sha256").update(token).digest("hex");

type LinkResult = { ok: true } | { ok: false; error: string };

export async function sendDataRoomLink(
  input: DataRoomRequestInput,
): Promise<LinkResult> {
  const requestId = crypto.randomUUID();
  const stored = await storeDataRoomRequest(input, requestId);
  if (!stored.ok) return stored;

  const token = randomBytes(32).toString("base64url");
  const failed = {
    ok: false,
    error: "We couldn't email your link. Please try again.",
  } as const;

  try {
    const { error } = await createSupabaseAdminClient()
      .from("data_room_access_links")
      .insert({
        token_hash: hash(token),
        request_id: requestId,
        expires_at: new Date(
          Date.now() + LINK_TTL_MINUTES * 60_000,
        ).toISOString(),
      });
    if (error) {
      console.error("sendDataRoomLink: insert failed", error.code);
      return failed;
    }
  } catch {
    console.error("sendDataRoomLink: database unavailable");
    return failed;
  }

  // Nothing the visitor typed goes into the message, so the form can't be used
  // to send someone else's words from our address. The token sits after a `#`,
  // which browsers never send to a server, so it stays out of access logs.
  const sent = await sendEmail({
    to: stored.email,
    subject: "Your link to the Orgofin data room",
    text: [
      "Open the Orgofin investor data room:",
      `${siteConfig.url}/investors/data-room#access=${token}`,
      `The link works once, for ${LINK_TTL_MINUTES} minutes.`,
      "If you didn't ask for this, you can ignore it.",
    ].join("\n\n"),
  });
  return sent ? { ok: true } : failed;
}

export type OpenRoomResult =
  | Extract<DataRoomAccessResult, { ok: true }>
  | { ok: false; reason: "link" | "unavailable" };

/** Use a link. The update matches at most once, so two clicks can't both win. */
export async function openDataRoom(token: unknown): Promise<OpenRoomResult> {
  if (typeof token !== "string" || !TOKEN_PATTERN.test(token)) {
    return { ok: false, reason: "link" };
  }
  try {
    const now = new Date().toISOString();
    const { data, error } = await createSupabaseAdminClient()
      .from("data_room_access_links")
      .update({ used_at: now })
      .eq("token_hash", hash(token))
      .is("used_at", null)
      .gt("expires_at", now)
      .select("request_id");
    if (error) {
      console.error("openDataRoom: update failed", error.code);
      return { ok: false, reason: "unavailable" };
    }
    if (data.length !== 1) return { ok: false, reason: "link" };
  } catch {
    console.error("openDataRoom: database unavailable");
    return { ok: false, reason: "unavailable" };
  }
  return { ok: true, documents: await signDocuments() };
}
