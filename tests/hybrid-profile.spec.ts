import { test } from "../fixtures/hybrid.fixture";

test(
  "Hybrid E2E: API-registered user lands directly on Account Dashboard via JWT injection",
  { tag: ["@hybrid", "@smoke"] },
  async ({ authenticatedUser, accountPage }) => {
    const fullName = `${authenticatedUser.user.first_name} ${authenticatedUser.user.last_name}`;

    await test.step("1. Open app with injected JWT token and verify user is authenticated in navbar", async () => {
      await accountPage.navigateTo("/");
      await accountPage.verifyUserLoggedIn(fullName);
    });

    await test.step("2. Navigate to Account Dashboard via user dropdown and verify page loaded", async () => {
      await accountPage.openMyAccount(fullName);
      await accountPage.verifyPageLoaded();
    });
  },
);
