"use client";

import { useSyncExternalStore } from "react";

/** Far enough that something at the very top of the page has moved. */
const THRESHOLD = 10;

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

/** Has the page left its top? Renders again only when the answer changes. */
export function useScrolled(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > THRESHOLD,
    () => false,
  );
}
