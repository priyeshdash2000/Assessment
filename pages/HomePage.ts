import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly homePageSlider: Locator
    readonly homePageLink: Locator
    readonly productsLink: Locator
    readonly cartLink: Locator
    readonly signupLoginLink: Locator
    readonly loggedInAsLabel: Locator
    readonly logoutLink: Locator
    readonly contactUsLink: Locator
    readonly testCasesLink: Locator
    readonly deleteAccountLink: Locator
    readonly accountDeletedHeading: Locator

    constructor(page:Page) {
        this.page = page;
        this.homePageSlider = page.locator('#slider-carousel.carousel.slide');
        this.homePageLink = page.getByRole('link', { name: "Home"})
        this.productsLink = page.getByRole('link', { name: "Products"})
        this.cartLink = page.getByRole('link', { name: "Cart"}) 
        this.signupLoginLink = page.getByRole('link', { name: " Signup / Login"})
        this.loggedInAsLabel = page.getByText('Logged in as');
        this.logoutLink = page.getByRole('link', { name: ' Logout' });
        this.contactUsLink = page.getByRole('link', { name: ' Contact us' });
        this.testCasesLink = page.getByRole('link', { name: ' Test Cases' }).nth(0);
        this.deleteAccountLink  = page.getByRole('link', { name: ' Delete Account' });
        this.accountDeletedHeading = page.getByRole('heading', { name: 'Account Deleted!' });
    }

    async goto() {
        await this.page.goto('/');
        await this.page.waitForLoadState('domcontentloaded');
    }

  
    async verifyHomePageVisible() {
        await expect(this.homePageSlider).toBeVisible();
    }
    
    async clickSignupLogin() {
        await this.signupLoginLink.click();
    }
    
    async clickDeleteAccount() {
        await this.deleteAccountLink.click();
    }
    
    async clickLogout() {
        await this.logoutLink.click();
    }
    
    async clickContactUs() {
        await this.contactUsLink.click();
    }
    
    async clickTestCases() {
        await this.testCasesLink.click();
    }
    
    async clickProducts() {
        await this.productsLink.click();
    }
    
    async verifyLoggedInAs(username: string) {
        await expect(this.page.getByText(`Logged in as ${username}`)).toBeVisible();
    }
    
    async verifyAccountDeleted() {
        await expect(this.accountDeletedHeading).toBeVisible();
    }

}