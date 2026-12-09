import { test } from "../fixtures/hybrid.fixture";

test("Hybrid E2E: API-registered user lands directly on Account Dashboard via JWT injection", async ({
  authenticatedUser,
  accountPage,
}) => {
  const fullName = `${authenticatedUser.user.first_name} ${authenticatedUser.user.last_name}`;

  // 1. Open app with injected JWT token and verify user is authenticated in navbar
  await accountPage.navigateTo("/");
  await accountPage.verifyUserLoggedIn(fullName);

  // 2. Navigate to Account Dashboard via user dropdown and verify page loaded
  await accountPage.openMyAccount(fullName);
  await accountPage.verifyPageLoaded();
});
