import { expect, test } from "@playwright/test";

test.describe("ContextBridge End-to-End Flow", () => {
  test("consent -> interview -> knowledge browser -> privacy", async ({
    page,
  }) => {
    await page.goto("/interview");
    await expect(
      page.getByRole("heading", { name: /Start Handover Interview/i })
    ).toBeVisible();

    await page.goto("/knowledge");
    await expect(
      page.getByRole("heading", { name: /Knowledge Browser/i })
    ).toBeVisible();

    await page.goto("/privacy");
    await expect(
      page.getByRole("heading", { name: /Privacy & Consent/i })
    ).toBeVisible();
  });
});
