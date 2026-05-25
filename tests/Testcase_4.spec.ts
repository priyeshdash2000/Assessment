import { test, expect } from '@playwright/test';
import { HomePage }   from '../pages/HomePage';
import { LoginPage }  from '../pages/LoginPage';
import { existingUser } from '../test-data/testData';


test('Testcase 04 - Logout User', async ({ page }) => {
  const homePage  = new HomePage(page);
  const loginPage = new LoginPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click Signup / Login
  await homePage.clickSignupLogin();

  // Step 5: Verify 'Login to your account'
  await loginPage.verifyLoginHeadingVisible();

  // Step 6-7: Login with correct credentials
  await loginPage.login(existingUser.email, existingUser.password);

  // Step 8: Verify 'Logged in as username'
  await homePage.verifyLoggedInAs(existingUser.name);

  // Step 9: Click 'Logout'
  await homePage.clickLogout();

  // Step 10: Verify user is on the login page
  await expect(page).toHaveURL(/.*login/);
  await loginPage.verifyLoginHeadingVisible();
});