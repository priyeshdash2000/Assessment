import { test, expect } from '@playwright/test';
import { HomePage }    from '../pages/HomePage';
import { LoginPage }   from '../pages/LoginPage';
import { SignupPage }  from '../pages/SignupPage';
import { newUser }     from '../test-data/testData';


test('Testcase 01 - Register User', async ({ page }) => {
  const homePage   = new HomePage(page);
  const loginPage  = new LoginPage(page);
  const signupPage = new SignupPage(page);

  const email = newUser.email();
  console.log('---------', email)

  // Step 2 and 3: Navigate to the URL and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click Signup/Login
  await homePage.clickSignupLogin();

  // Step 5: Verify 'New User Signup!' 
  await loginPage.verifySignupHeadingVisible();

  // Step 6-7: Enter name and email, click Signup
  await loginPage.signup(newUser.name, email);

  // Step 8: Verify 'Enter Account Information' heading
  await signupPage.verifySignupPageLoaded();

  // Step 9-11: Fill account info including newsletter & special offers checkboxes
  await signupPage.fillAccountInfo({
    title:         newUser.title,
    password:      newUser.password,
    dob:           newUser.dob,
    newsletter:    newUser.newsletter,
    specialOffers: newUser.specialOffers,
  });

  // Step 12: Fill address details
  await signupPage.fillAddressInfo({
    firstName:    newUser.firstName,
    lastName:     newUser.lastName,
    company:      newUser.company,
    address1:     newUser.address1,
    address2:     newUser.address2,
    country:      newUser.country,
    state:        newUser.state,
    city:         newUser.city,
    zipcode:      newUser.zipcode,
    mobileNumber: newUser.mobileNumber,
  });

  // Step 13: Click 'Create Account'
  await signupPage.clickCreateAccount();

  // Step 14: Verify 'ACCOUNT CREATED!'
  await signupPage.verifyAccountCreated();

  // Step 15: Click 'Continue'
  await signupPage.clickContinue();

  // Step 16: Verify 'Logged in as username'
  await homePage.verifyLoggedInAs(newUser.name);

  // Step 17: Click 'Delete Account'
  await homePage.clickDeleteAccount();

  // Step 18: Verify 'ACCOUNT DELETED'
  await homePage.verifyAccountDeleted();
});