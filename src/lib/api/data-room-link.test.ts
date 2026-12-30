import { createHash } from "node:crypto";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { env, leadInsert, linkInsert, consume } = vi.hoisted(() => ({
  env: {} as Record<string, string | undefined>,
  leadInsert: vi.fn(),
  linkInsert: vi.fn(),
  consume: vi.fn(),
}));

vi.mock("@/env", () => ({ env }));
vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: () => ({ from: () => ({ insert: leadInsert }) }),
  createSupabaseAdminClient: () => ({
    from: () => ({
      insert: linkInsert,
      update: () => ({
        eq: (_: string, tokenHash: string) => ({
          is: () => ({ gt: () => ({ select: () => consume(tokenHash) }) }),
        }),
      }),
    }),
    storage: {
      from: () => ({
        createSignedUrl: async (path: string) => ({
          data: { signedUrl: `https://signed.example/${path}` },
          error: null,
        }),
      }),
    },
  }),
}));

import {
  isEmailCheckOn,
  openDataRoom,
  sendDataRoomLink,
} from "@/lib/api/data-room-link";

const INPUT = {
  name: "Buy now http://spam.example",
  email: "ada@fund.com",
  firm: "Analytical Capital",
};
const fetchMock = vi.fn();

beforeEach(() => {
  env.RESEND_API_KEY = "test-key";
  env.EMAIL_FROM = "Orgofin <test@orgofin.test>";
  leadInsert.mockResolvedValue({ error: null });
  linkInsert.mockResolvedValue({ error: null });
  fetchMock.mockResolvedValue({ ok: true, status: 200 });
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

const sentEmail = () =>
  JSON.parse((fetchMock.mock.calls[0]?.[1] as RequestInit).body as string) as {
    to: string[];
    text: string;
  };

describe("isEmailCheckOn", () => {
  it("is off unless the setting is exactly true", () => {
    expect(isEmailCheckOn()).toBe(false);
    env.DATA_ROOM_VERIFY_EMAIL = "true";
    expect(isEmailCheckOn()).toBe(true);
    delete env.DATA_ROOM_VERIFY_EMAIL;
  });
});

describe("sendDataRoomLink", () => {
  it("emails the token but stores only its hash, tied to the request", async () => {
    expect(await sendDataRoomLink(INPUT)).toEqual({ ok: true });

    const email = sentEmail();
    expect(email.to).toEqual(["ada@fund.com"]);
    const token = /#access=([\w-]{43})\n/.exec(email.text)?.[1];
    expect(token).toBeDefined();

    const link = linkInsert.mock.calls[0]?.[0];
    expect(link.token_hash).toBe(
      createHash("sha256").update(token!).digest("hex"),
    );
    expect(JSON.stringify(link)).not.toContain(token);
    expect(link.request_id).toBe(leadInsert.mock.calls[0]?.[0].id);
    const ttl = Date.parse(link.expires_at) - Date.now();
    expect(ttl).toBeGreaterThan(29 * 60_000);
    expect(ttl).toBeLessThanOrEqual(30 * 60_000);
  });

  it("puts nothing the visitor typed into the message", async () => {
    await sendDataRoomLink(INPUT);
    expect(sentEmail().text).not.toContain("spam.example");
  });

  it.each([
    [
      "the provider rejects it",
      () => fetchMock.mockResolvedValue({ ok: false }),
    ],
    ["the provider is down", () => fetchMock.mockRejectedValue(new Error())],
    ["no provider is set up", () => delete env.RESEND_API_KEY],
    [
      "the link isn't stored",
      () => linkInsert.mockResolvedValue({ error: {} }),
    ],
  ])("stays shut when %s", async (_, arrange) => {
    arrange();
    expect(await sendDataRoomLink(INPUT)).toMatchObject({ ok: false });
  });
});

describe("openDataRoom", () => {
  const TOKEN = "a".repeat(43);

  it("returns signed documents for a live link", async () => {
    consume.mockResolvedValue({ data: [{ request_id: "r" }], error: null });
    const result = await openDataRoom(TOKEN);
    expect(consume).toHaveBeenCalledExactlyOnceWith(
      createHash("sha256").update(TOKEN).digest("hex"),
    );
    expect(result.ok && result.documents.some((d) => d.url)).toBe(true);
  });

  it("refuses a used, expired or unknown link", async () => {
    consume.mockResolvedValue({ data: [], error: null });
    expect(await openDataRoom(TOKEN)).toEqual({ ok: false, reason: "link" });
  });

  it.each([undefined, 7, "", "short", `${TOKEN}'`])(
    "refuses %s without asking the database",
    async (token) => {
      expect(await openDataRoom(token)).toEqual({ ok: false, reason: "link" });
      expect(consume).not.toHaveBeenCalled();
    },
  );

  it("doesn't blame the link when the database fails", async () => {
    consume.mockRejectedValue(new Error("down"));
    expect(await openDataRoom(TOKEN)).toEqual({
      ok: false,
      reason: "unavailable",
    });
  });
});
