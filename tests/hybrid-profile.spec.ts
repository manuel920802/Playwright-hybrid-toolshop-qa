import { test, expect } from "../fixtures/hybrid.fixture";

test("Hybrid E2E: API-registered user lands directly on Account Dashboard via JWT injection", async ({
  page,
  authenticatedUser,
}) => {
  const fullName = `${authenticatedUser.user.first_name} ${authenticatedUser.user.last_name}`;
  const userMenu = page.getByRole("menuitem", { name: fullName });
  const myAccountLink = page.getByRole("link", { name: "My account" });
  const myAccountHeading = page.getByRole("heading", { level: 1 });

  // 1. Open app with injected JWT token and verify user is already authenticated in navbar
  await page.goto("/");
  await expect(userMenu).toBeVisible();

  // 2. Navigate to Account Dashboard via user menu
  await userMenu.click();
  await myAccountLink.click();

  // 3. Verify navigation to Account Dashboard succeeded
  await expect(page).toHaveURL(/\/account$/);
  await expect(myAccountHeading).toContainText(/My account/i);
});
