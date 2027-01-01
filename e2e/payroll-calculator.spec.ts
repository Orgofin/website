import { PAYROLL_CALCULATOR_ON } from "@/lib/site/payroll-calculator";

import { expect, test } from "./fixtures";

// Run with the same SHOW_PAYROLL_CALCULATOR value the site was built with.
test("the calculator is unreachable and unlinked while hidden", async ({
  page,
}) => {
  test.skip(PAYROLL_CALCULATOR_ON, "the calculator is on in this build");
  const response = await page.goto("/payroll-calculator");
  expect(response?.status()).toBe(404);
  for (const path of ["/", "/hr-payroll"]) {
    await page.goto(path);
    await expect(
      page.locator('a[href="/payroll-calculator"]'),
      path,
    ).toHaveCount(0);
  }
});

test("the calculator answers, explains and catches mistakes", async ({
  page,
}) => {
  test.skip(!PAYROLL_CALCULATOR_ON, "the calculator is hidden in this build");
  const sent: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") sent.push(request.url());
  });
  await page.goto("/payroll-calculator");
  const main = page.getByRole("main");
  const paper = (name: string) =>
    main.getByRole("region", { name, exact: true });

  // Opens on an answer, for Asha's salary.
  await expect(paper("Provident fund")).toContainText("₹3,600");
  await expect(paper("ESI")).toContainText("Above the ESI limit of ₹21,000");
  await expect(paper("Gratuity")).toContainText("₹1,03,846");

  // A low basic is raised to half of the total, and says so.
  await main.getByLabel("Basic pay and DA").fill("12000");
  await main.getByLabel("Total pay").fill("40000");
  await expect(paper("Provident fund")).toContainText(
    "Half of total pay, because basic is less than half",
  );
  await expect(paper("ESI")).toContainText("₹150");

  await main.getByLabel("Total pay").fill("90000");
  await main.getByLabel("Up to ₹25,000").check();
  await expect(paper("Provident fund")).toContainText(
    "12% of the first ₹25,000",
  );

  await main.getByLabel("Years worked").fill("2");
  await expect(paper("Gratuity")).toContainText("Not due yet");
  await main.getByLabel("Fixed term").check();
  await expect(paper("Gratuity")).toContainText("Paid once, on leaving");

  await main.getByLabel("Basic pay and DA").fill("95000");
  await expect(main.getByText("Basic pay can’t be more")).toBeVisible();
  await expect(paper("Gratuity")).toHaveCount(0);

  expect(sent, "the page promises nothing is sent").toEqual([]);
});
