"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/Button";
import { getTheme, setTheme, subscribeTheme, TOOLBAR_COLOR } from "@/lib/theme";

/** Switches between the light and dark theme (lib/theme). */
export function ThemeToggle({ className }: { className?: string }) {
  const dark =
    useSyncExternalStore(subscribeTheme, getTheme, () => "light") === "dark";

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", TOOLBAR_COLOR[dark ? "dark" : "light"]);
  }, [dark]);

  return (
    <Button
      variant="ghost"
      size="sm"
      iconOnly
      className={className}
      role="switch"
      aria-checked={dark}
      aria-label="Dark theme"
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {/* CSS picks the icon, so it is right before React has loaded. */}
      <Moon size={20} aria-hidden="true" className="dark:hidden" />
      <Sun size={20} aria-hidden="true" className="hidden dark:block" />
    </Button>
  );
}
