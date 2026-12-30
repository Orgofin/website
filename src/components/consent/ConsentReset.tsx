"use client";

import { forgetConsent } from "@/lib/consent/store";

/** Withdraws the analytics decision and asks again (/privacy §10). */
export function ConsentReset() {
  return (
    <button
      type="button"
      className="link cursor-pointer"
      onClick={() => {
        forgetConsent();
        window.location.reload();
      }}
    >
      Reset your analytics choice.
    </button>
  );
}
