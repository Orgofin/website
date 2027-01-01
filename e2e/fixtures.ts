import { test as base } from "@playwright/test";

/**
 * The page fixture for specs that also run in WebKit.
 *
 * The site sends `upgrade-insecure-requests`. Chromium and Firefox exempt
 * localhost; WebKit does not, so over http it asks for every stylesheet and
 * script on https://localhost and gets none of them. Only WebKit's copy of
 * the header is changed, and only here: the header the site ships stays as is.
 */
export const test = base.extend({
  page: async ({ page, browserName }, runTest) => {
    if (browserName === "webkit") {
      // Pages only. Sending every file through here makes the long specs time out.
      const isPage = (url: URL) =>
        !/^\/(_next|api)\/|\.\w+$/.test(url.pathname) &&
        !url.searchParams.has("_rsc");
      await page.route(isPage, async (route) => {
        if (route.request().resourceType() !== "document") {
          return route.fallback();
        }
        // Redirects go back to the browser, so its address stays right.
        const response = await route.fetch({ maxRedirects: 0 });
        const headers = response.headers();
        const policy = headers["content-security-policy"];
        if (policy) {
          headers["content-security-policy"] = policy.replace(
            /;?\s*upgrade-insecure-requests/,
            "",
          );
        }
        await route.fulfill({ response, headers });
      });
    }
    await runTest(page);
  },
});

export { expect, type Page } from "@playwright/test";
