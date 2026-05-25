import { Page, Locator, expect } from '@playwright/test';


export class SignupPage {
  readonly page: Page

  // Account info
  readonly titleMrRadio: Locator
  readonly titleMrsRadio: Locator
  readonly nameInput: Locator
  readonly emailInput: Locator          
  readonly passwordInput: Locator

  // Date of Birth dropdowns
  readonly dayDropdown: Locator
  readonly monthDropdown: Locator
  readonly yearDropdown: Locator

  // Checkboxes
  readonly newsletterCheckbox: Locator
  readonly specialOffersCheckbox: Locator

  // Address Information
  readonly firstNameInput: Locator
  readonly lastNameInput: Locator
  readonly companyInput: Locator
  readonly address1Input: Locator
  readonly address2Input: Locator
  readonly countryDropdown: Locator
  readonly stateInput: Locator
  readonly cityInput: Locator
  readonly zipcodeInput: Locator
  readonly mobileNumberInput: Locator

  // Create account button
  readonly createAccountButton: Locator

  // Success
  readonly accountCreatedSucessMessage: Locator
  readonly continueButton: Locator

constructor(page: Page) {
    this.page = page;
    this.titleMrRadio  = page.locator('#uniform-id_gender1');
    this.titleMrsRadio = page.locator('#uniform-id_gender2');
    this.nameInput = page.getByLabel('Name *', { exact: true });
    this.emailInput = page.getByLabel('Email *');
    this.passwordInput = page.getByLabel('Password *');
    this.dayDropdown = page.locator('#days');
    this.monthDropdown = page.locator('#months');
    this.yearDropdown = page.locator('#years');
    this.newsletterCheckbox = page.getByRole('checkbox', { name: 'Sign up for our newsletter!'});
    this.specialOffersCheckbox = page.getByRole('checkbox', { name: 'Receive special offers from our partners!'});
    this.firstNameInput = page.getByLabel('First name *');
    this.lastNameInput = page.getByLabel('Last name *');
    this.companyInput = page.getByLabel('Company').nth(0);
    this.address1Input  = page.getByLabel('Address *', { exact: false });
    this.address2Input = page.getByLabel('Address 2');
    this.countryDropdown  = page.locator('#country');
    this.stateInput = page.getByLabel('State *');
    this.cityInput  = page.getByLabel('City *');
    this.zipcodeInput = page.locator('#zipcode');
    this.mobileNumberInput = page.getByLabel('Mobile Number *');
    this.createAccountButton = page.getByRole('button', { name: 'Create Account' });
    this.accountCreatedSucessMessage = page.getByRole('heading', { name: 'Account Created!' });
    this.continueButton = page.getByRole('link', { name: 'Continue' });
  }


  async verifySignupPageLoaded() {
    await expect(this.page).toHaveURL(/.*signup/);
    await expect(this.page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();
  }

  async selectTitle(title: 'Mr' | 'Mrs') {
    if (title === 'Mr') {
      await this.titleMrRadio.check();
    } else {
      await this.titleMrsRadio.check();
    }
  }

  async fillAccountInfo(info: {
    title: 'Mr' | 'Mrs';
    password: string;
    dob: { day: string; month: string; year: string };
    newsletter?: boolean;
    specialOffers?: boolean;
    })  {
        if (info.title === 'Mr') {
            await this.titleMrRadio.check();
        }
        else {
            await this.titleMrsRadio.check();
        }
        await this.passwordInput.fill(info.password);
        await this.dayDropdown.selectOption(info.dob.day);
        await this.monthDropdown.selectOption(info.dob.month);
        await this.yearDropdown.selectOption(info.dob.year);
        if (info.newsletter)    await this.newsletterCheckbox.check();
        if (info.specialOffers) await this.specialOffersCheckbox.check();
  }

  async fillAddressInfo(address: {
    firstName: string;
    lastName: string;
    company?: string;
    address1: string;
    address2?: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
    })  {
    await this.firstNameInput.fill(address.firstName);
    await this.lastNameInput.fill(address.lastName);
    if (address.company) await this.companyInput.fill(address.company);
    await this.address1Input.fill(address.address1);
    if (address.address2) await this.address2Input.fill(address.address2);
    await this.countryDropdown.selectOption(address.country);
    await this.stateInput.fill(address.state);
    await this.cityInput.fill(address.city);
    await this.zipcodeInput.fill(address.zipcode);
    await this.mobileNumberInput.fill(address.mobileNumber);
  }

  async clickCreateAccount() {
    await this.createAccountButton.click();
  }
 
  async clickContinue() {
    await this.continueButton.click();
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedSucessMessage).toBeVisible();
    await expect(this.page.getByText("Congratulations! Your new account has been successfully created!")).toBeVisible();
  }

  

}