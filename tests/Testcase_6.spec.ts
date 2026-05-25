import { test, expect } from '@playwright/test';
import { HomePage }      from '../pages/HomePage';
import { ContactUsPage } from '../pages/ContactUsPage';
import { contactForm }   from '../test-data/testData';


test('Testcase 06 - Contact Us Form', async ({ page }) => {
  const homePage      = new HomePage(page);
  const contactUsPage = new ContactUsPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click 'Contact Us'
  await homePage.clickContactUs();

  // Step 5: Verify 'GET IN TOUCH'
  await contactUsPage.verifyGetInTouchVisible();

  // Step 6-7: Fill form fields and upload file
  await contactUsPage.fillContactForm({
    name:     contactForm.name,
    email:    contactForm.email,
    subject:  contactForm.subject,
    message:  contactForm.message,
    filePath: contactForm.filePath,
  });

  // Step 8-9: Submit the form
  await contactUsPage.submitForm();

  // Step 10: Verify success message
  await contactUsPage.verifySuccessMessage();

  // Step 11: Click 'Home' and verify home page
  await contactUsPage.clickHome();
  await homePage.verifyHomePageVisible();
  await expect(page).toHaveURL('/');
});