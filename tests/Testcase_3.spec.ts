import { test } from '@playwright/test';
import { HomePage }  from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';


test('Testcase 03 - Login User with incorrect email and password', async ({ page }) => {
  const homePage  = new HomePage(page);
  const loginPage = new LoginPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click Signup / Login
  await homePage.clickSignupLogin();

  // Step 5: Verify 'Login to your account'
  await loginPage.verifyLoginHeadingVisible();

  // Step 6-7: Enter wrong credentials and click Login
  await loginPage.login('wrong_email@test.com', 'wrongpassword123');

  // Step 8: Verify error message
  await loginPage.verifyLoginError();
});