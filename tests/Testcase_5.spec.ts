import { test } from '@playwright/test';
import { HomePage }   from '../pages/HomePage';
import { LoginPage }  from '../pages/LoginPage';
import { existingUser } from '../test-data/testData';


test('Testcase 05 - Register User with existing email', async ({ page }) => {
  const homePage  = new HomePage(page);
  const loginPage = new LoginPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click Signup / Login
  await homePage.clickSignupLogin();

  // Step 5: Verify 'New User Signup!' heading
  await loginPage.verifySignupHeadingVisible();

  // Step 6-7: Enter already registered email and click Signup
  await loginPage.signup(existingUser.name, existingUser.email);

  // Step 8: Verify error message
  await loginPage.verifySignupEmailExistsError();
});