import { Page, Locator, expect } from '@playwright/test';
import path from 'path';

export class ContactUsPage {
  readonly page: Page;

  readonly getInTouchHeading: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageTextArea: Locator;
  readonly fileUploadInput: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly homeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.getInTouchHeading = page.getByRole('heading', { name: 'Get In Touch' });
    this.nameInput = page.getByPlaceholder('Name');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.getByPlaceholder('Subject');
    this.messageTextArea = page.getByPlaceholder('Your Message Here');
    this.fileUploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.successMessage = page.locator('.status.alert.alert-success');
    this.homeButton = page.getByRole('link', { name: ' Home' }).nth(1);
  }

  async verifyGetInTouchVisible() {
    await expect(this.getInTouchHeading).toBeVisible();
  }

  async fillContactForm(details: {
    name: string;
    email: string;
    subject: string;
    message: string;
    filePath?: string;
    }) {
    await this.nameInput.fill(details.name);
    await this.emailInput.fill(details.email);
    await this.subjectInput.fill(details.subject);
    await this.messageTextArea.fill(details.message);
    if (details.filePath) {
      await this.fileUploadInput.setInputFiles(details.filePath);
    }
    await this.page.waitForTimeout(2000);
  }

  async submitForm() {
    this.page.once('dialog', async (dialog) => {
    expect(dialog.type()).toBe('confirm');
    await dialog.accept();
    }); 
    await this.submitButton.click();
  }

  async verifySuccessMessage() {
    await expect(this.successMessage).toContainText('Success! Your details have been submitted successfully.');
  }

  async clickHome() {
    await this.homeButton.click();
  }
}