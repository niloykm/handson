import { test, expect } from "@playwright/test";

test.describe("HandsOn Platform UI/UX & E2E Tests", () => {
  test("Landing page renders unified Community Volunteering hero, workflow, and modules", async ({ page }) => {
    await page.goto("/");

    await expect(page.locator("h1")).toContainText("Coordinate local volunteering and neighborhood mutual aid.");
    await expect(page.getByText("Featured Upcoming Event")).toBeVisible();
    await expect(page.getByText("How HandsOn Works", { exact: false })).toBeVisible();
    await expect(page.getByText("Discover Local Events")).toBeVisible();
    await expect(page.getByText("Reserve Your Spot")).toBeVisible();
    await expect(page.getByText("Log & Verify Hours")).toBeVisible();

    await expect(page.getByText("Event Discovery & Map View")).toBeVisible();
    await expect(page.getByText("Atomic Seat Capacity")).toBeVisible();
    await expect(page.getByText("Ready to make a local impact?")).toBeVisible();
    await expect(page.getByText("HandsOn Community Network")).toBeVisible();
  });

  test("Homepage and Events pass zero console/page/network errors, zero broken images, and 0px overflow at 1440x900 and 390x844", async ({ page }) => {
    const viewports = [
      { width: 1440, height: 900 },
      { width: 390, height: 844 },
    ];
    const routes = ["/", "/events"];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of routes) {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        const failedRequests: string[] = [];

        const onConsole = (msg: any) => {
          if (msg.type() === "error") consoleErrors.push(msg.text());
        };
        const onPageError = (err: Error) => pageErrors.push(err.message);
        const onResponse = (res: any) => {
          if (res.status() >= 400) {
            failedRequests.push(`${res.status()} ${res.url()}`);
          }
        };
        const onRequestFailed = (req: any) => {
          failedRequests.push(`FAILED ${req.url()} (${req.failure()?.errorText || "unknown"})`);
        };

        page.on("console", onConsole);
        page.on("pageerror", onPageError);
        page.on("response", onResponse);
        page.on("requestfailed", onRequestFailed);

        await page.goto(route, { waitUntil: "networkidle" });
        await page.waitForTimeout(400);

        const metrics = await page.evaluate(() => {
          const imgs = Array.from(document.querySelectorAll("img"));
          const brokenImgs = imgs
            .filter((img) => !img.complete || img.naturalWidth === 0)
            .map((img) => img.src);
          return {
            scrollWidth: document.documentElement.scrollWidth,
            innerWidth: window.innerWidth,
            brokenImgs,
          };
        });

        page.off("console", onConsole);
        page.off("pageerror", onPageError);
        page.off("response", onResponse);
        page.off("requestfailed", onRequestFailed);

        expect(consoleErrors, `Console errors on ${route} @ ${vp.width}x${vp.height}`).toEqual([]);
        expect(pageErrors, `Page errors on ${route} @ ${vp.width}x${vp.height}`).toEqual([]);
        expect(failedRequests, `Failed requests on ${route} @ ${vp.width}x${vp.height}`).toEqual([]);
        expect(metrics.brokenImgs, `Broken images on ${route} @ ${vp.width}x${vp.height}`).toEqual([]);
        expect(metrics.scrollWidth, `Horizontal overflow on ${route} @ ${vp.width}x${vp.height}`).toBe(metrics.innerWidth);
      }
    }
  });

  test("Responsive layout verification at 768px tablet viewport", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const innerWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBe(innerWidth);
    await expect(page.locator("h1")).toBeVisible();
  });

  test("Events directory renders initiative cards", async ({ page }) => {
    await page.goto("/events");

    await expect(page.locator("h1")).toContainText("Volunteer Opportunities");
    await expect(page.getByPlaceholder(/Search initiatives/i)).toBeVisible();

    const cardCount = await page.locator(".card-saas").count();
    expect(cardCount).toBeGreaterThan(0);
  });

  test("Community Help page renders mutual aid requests", async ({ page }) => {
    await page.goto("/community-help");

    await expect(page.locator("h1")).toContainText("Mutual Aid");
    await expect(page.locator("button:has-text('New Support Request')")).toBeVisible();

    const requestCards = await page.locator(".card-saas").count();
    expect(requestCards).toBeGreaterThan(0);
  });

  test("Teams page renders tabs and squads", async ({ page }) => {
    await page.goto("/teams");

    await expect(page.locator("h1")).toContainText("Volunteer Teams");
    await expect(page.locator("button:has-text('Discover')")).toBeVisible();
    await expect(page.locator("button:has-text('Rankings')")).toBeVisible();
  });

  test("Auth pages render cleanly without demo credential bypass", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h2")).toContainText("Welcome Back");
    await expect(page.locator("button:has-text('Sign In')")).toBeVisible();

    await page.goto("/signup");
    await expect(page.locator("h2")).toContainText("Create Account");
    await expect(page.locator("button:has-text('Get Started')")).toBeVisible();
  });

  test("Event detail page renders without organizer object crash or console errors", async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.goto("/events/ev-1", { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toBeVisible();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
