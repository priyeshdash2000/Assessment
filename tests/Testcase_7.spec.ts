import { test, expect } from '@playwright/test';
import { HomePage }      from '../pages/HomePage';
import { TestcasesPage } from '../pages/TestcasesPage';


test('Testcase 07 - Verify Test Cases Page', async ({ page }) => {
  const homePage      = new HomePage(page);
  const testcasesPage = new TestcasesPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click 'Test Cases'
  await homePage.clickTestCases();

  // Step 5: Verify user is on the test cases page
  await testcasesPage.verifyTestCasesPageLoaded();
});