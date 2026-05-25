import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page

    // Login Section
    readonly loginHeading: Locator
    readonly loginEmailInput: Locator
    readonly loginPasswordInput: Locator
    readonly loginButton: Locator
    readonly invalidCredentialsMessage: Locator

    //Signup Section
    readonly signupHeading: Locator
    readonly signupNameInput: Locator
    readonly signupEmailInput: Locator
    readonly signupButton: Locator
    readonly emailAlreadyExistsMessage: Locator

    constructor(page:Page) {
        this.page = page;
        
        // Login locators
        this.loginHeading  = page.getByRole('heading', { name: 'Login to your account' });
        this.loginEmailInput = page.getByPlaceholder('Email Address').nth(0);
        this.loginPasswordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' })
        this.invalidCredentialsMessage  = page.getByText('Your email or password is incorrect!');

        // Signup locators
        this.signupHeading = page.getByRole('heading', { name: 'New User Signup!' });
        this.signupNameInput = page.getByPlaceholder('Name');
        this.signupEmailInput = page.getByPlaceholder('Email Address').nth(1);
        this.signupButton = page.getByRole('button', { name: 'Signup' })
        this.emailAlreadyExistsMessage = page.getByText('Email Address already exist!');
    }


    async loginPageLoaded(){
        await expect(this.page).toHaveURL(/.*login/);
    }

    async verifyLoginHeadingVisible() {
        await expect(this.loginHeading).toBeVisible();
    }
 
    async verifySignupHeadingVisible() {
        await expect(this.signupHeading).toBeVisible();
    }

    async login(email: string, password: string) {
        await this.loginEmailInput.fill(email);
        await this.loginPasswordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginError() {
        await expect(this.invalidCredentialsMessage).toBeVisible();
    }

    async signup(name: string, email: string) {
        await this.signupNameInput.fill(name);
        await this.signupEmailInput.fill(email);
        await this.signupButton.click();
    }

    async verifySignupEmailExistsError() {
        await expect(this.emailAlreadyExistsMessage).toBeVisible();
    }
    
}