import { test, expect } from "@playwright/test";

test.describe("HandsOn Platform UI/UX & E2E Tests", () => {
  test("Landing page renders anti-slop hero, code terminal, and structured architecture", async ({ page }) => {
    await page.goto("/");

    // Verify direct, quantitative headline
    await expect(page.locator("h1")).toContainText("Execute code in 14 runtimes");

    // Verify quantitative telemetry metrics
    await expect(page.getByText("Cold Start Latency")).toBeVisible();
    await expect(page.getByText("Polyglot Runtimes").first()).toBeVisible();
    await expect(page.getByText("Namespace Isolation")).toBeVisible();

    // Verify interactive terminal widget
    await expect(page.locator("button:has-text('Run Sandbox')")).toBeVisible();

    // Verify How It Works 3-step technical flow
    await expect(page.getByText("How it works: from raw source to verified output in seconds.")).toBeVisible();
    await expect(page.getByText("Input & Configure")).toBeVisible();
    await expect(page.getByText("Execute in Isolated Sandbox")).toBeVisible();
    await expect(page.getByText("Verify & Assert Results")).toBeVisible();

    // Verify Core Architecture Bento grid
    await expect(page.getByText("Firecracker KVM Virtualization Engine")).toBeVisible();
    await expect(page.getByText("Pre-Warmed Base Images")).toBeVisible();

    // Verify Live Interactive Playground
    await expect(page.getByText("Test drive the sandbox in your browser.")).toBeVisible();
    await expect(page.locator("button:has-text('Execute Sandbox Verification')")).toBeVisible();

    // Verify Onboarding CTA panel
    await expect(page.getByText("Eliminate environment drift. Spin up your first sandbox in 28ms.")).toBeVisible();

    // Verify semantic engineering footer
    await expect(page.getByText("All 14 MicroVM Clusters Operational")).toBeVisible();
  });

  test("Responsive layout verification at 390px mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    // Zero horizontal scroll verification
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

    // Burger menu button visible on mobile
    const menuButton = page.locator("header button[aria-label='Toggle Menu']");
    await expect(menuButton).toBeVisible();

    // Hero title is visible and readable
    await expect(page.locator("h1")).toBeVisible();
  });

  test("Responsive layout verification at 768px tablet viewport", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");

    // Zero horizontal scroll verification
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(scrollWidth).toBeLessThanOrEqual(clientWidth + 2);

    // Main headline visible
    await expect(page.locator("h1")).toBeVisible();
  });

  test("Responsive layout verification at 1440px desktop viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    // Containment within max-w-7xl
    const container = page.locator(".max-w-7xl").first();
    await expect(container).toBeVisible();

    // Desktop navigation links visible
    await expect(page.locator("nav a:has-text('Sandboxes')")).toBeVisible();
    await expect(page.locator("nav a:has-text('Telemetry')")).toBeVisible();
  });

  test("Events & Sandboxes directory renders initiative cards", async ({ page }) => {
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

  test("Auth pages render cleanly with 1-click recruiter demo option", async ({ page }) => {
    await page.goto("/login");
    await expect(page.locator("h2")).toContainText("Welcome Back");
    await expect(page.locator("button:has-text('Sign In')")).toBeVisible();

    await page.goto("/signup");
    await expect(page.locator("h2")).toContainText("Create Account");
    await expect(page.locator("button:has-text('Get Started')")).toBeVisible();
  });
});
