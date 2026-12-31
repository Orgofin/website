/**
 * Builds public/og/<page>.png, the picture a link shows on WhatsApp, LinkedIn
 * and the like. Each card is the page's own headline and exhibit, laid out by
 * the running site, so the type and colours can't differ from the real thing.
 *
 *   npm run build && npm start
 *   node scripts/build-share-images.mjs
 *
 * Re-run when a page's headline or exhibit changes; e2e/smoke.spec.ts
 * checks that every page has a card. `default.png` (Home, legal pages) comes
 * from build-brand-icons.mjs.
 */
import { chromium } from "@playwright/test";

/** `exhibit` picks what to show on the right. Without one the card
 *  shows a large logo mark, and `field` colours it. */
const CARDS = {
  about: { exhibit: "main ul:has(.sheet)" },
  "company-brain": { exhibit: "main figure .sheet" },
  contact: { field: "field-red", note: "contact@orgofin.com" },
  "hr-payroll": { exhibit: "main figure .sheet" },
  investors: { note: "Pre-launch. Our case, and the order we build in." },
  "payroll-calculator": {
    exhibit: 'main section[aria-label="Provident fund"]',
    note: "Free. No sign-up.",
  },
  security: { exhibit: "main figure .sheet" },
  vision: { field: "field-ink", note: "HR and payroll first. Then CRM." },
};
const NOTE = "HR and payroll for India. In development.";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  colorScheme: "light",
  reducedMotion: "reduce",
});
// Without the site's scripts, React can't put back what is rearranged below.
await page.route("**/*.js*", (route) => route.abort());

for (const [name, card] of Object.entries(CARDS)) {
  if (only.length && !only.includes(name)) continue;
  await page.goto(`${base}/${name}`);
  await page.evaluate(
    ({ exhibit, field, note }) => {
      const make = (css, ...children) => {
        const el = document.createElement("div");
        el.style.cssText = css;
        el.append(...children);
        return el;
      };
      const logo = document
        .querySelector('header svg[aria-label="Orgofin"]')
        .cloneNode(true);
      // Finished, not caught halfway through drawing itself.
      logo.querySelector("path").classList.remove("animate-logo-draw");
      logo.style.cssText = "width:208px;height:64px;display:block";

      const title = make("", document.querySelector("main h1").textContent);
      title.className = "font-semibold text-balance width-poster";
      const text = make(
        "position:absolute;inset:48px auto 48px 64px;display:flex;flex-direction:column;justify-content:space-between",
        logo,
        title,
        make("font-size:24px;color:var(--fg-muted)", note),
      );
      text.style.width = exhibit ? "520px" : "620px";

      const root = make(
        "position:fixed;inset:0;z-index:999;overflow:hidden;background:var(--page);color:var(--fg)",
        text,
      );
      if (field) root.classList.add(field);
      if (exhibit) {
        const copy = document.querySelector(exhibit).cloneNode(true);
        root.append(
          make("position:absolute;left:640px;top:64px;width:496px", copy),
        );
      } else {
        // No exhibit: the mark itself, large, running off the corner.
        const mark = logo.cloneNode(true);
        mark.lastElementChild.remove(); // the name
        mark.setAttribute("viewBox", "0 0 40 40");
        mark.style.cssText =
          "position:absolute;left:720px;top:60px;width:640px;height:640px";
        root.prepend(mark);
      }
      document.body.replaceChildren(root);

      // The largest size at which the headline still fits its space. Transitions
      // are off because, even at the site's reduced-motion speed, one would
      // leave each measurement reading the previous size.
      const room = exhibit ? 370 : 340;
      title.style.lineHeight = "0.95";
      title.style.setProperty("transition", "none", "important");
      for (let size = exhibit ? 104 : 148; size > 40; size -= 2) {
        title.style.fontSize = `${size}px`;
        if (title.offsetHeight <= room && title.scrollWidth <= text.offsetWidth)
          break;
      }
    },
    { note: NOTE, ...card },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
}
await browser.close();
