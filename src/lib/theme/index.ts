/**
 * Light or dark. Light is the default for everyone; dark is a choice the
 * visitor makes with the toggle and this browser remembers.
 *
 * The `data-theme` attribute on <html> is the single source of truth: CSS reads
 * it, the pre-paint script sets it, and the toggle subscribes to it.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "orgofin-theme";

/** The `--page` token of each theme, for the browser's own toolbar. */
export const TOOLBAR_COLOR = { light: "#FFFFFF", dark: "#191615" } as const;

/** Runs in <head> before anything paints, so a dark visit never flashes white. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;

const listeners = new Set<() => void>();

export function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function setTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the choice still holds for this page.
  }
  for (const listener of listeners) listener();
}

export function subscribeTheme(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
