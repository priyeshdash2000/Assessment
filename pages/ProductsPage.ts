import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;

  readonly allProductsHeading: Locator;
  readonly productsList: Locator;
  readonly firstViewProductLink: Locator;

  // product detail page locators
  readonly productName: Locator;
  readonly productCategory: Locator;
  readonly productPrice: Locator;
  readonly productAvailability: Locator;
  readonly productCondition: Locator;
  readonly productBrand: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.productsList = page.locator('.features_items');
    this.firstViewProductLink = page.getByRole('link', { name: 'View Product' }).first();

    // product details
    this.productName = page.locator('.product-information h2');
    this.productCategory = page.locator('.product-information p').filter({ hasText: 'Category' });
    this.productPrice = page.locator('.product-information span span');
    this.productAvailability = page.locator('.product-information p').filter({ hasText: 'Availability' });
    this.productCondition = page.locator('.product-information p').filter({ hasText: 'Condition' });
    this.productBrand = page.locator('.product-information p').filter({ hasText: 'Brand' });
  }

  async verifyAllProductsPageVisible() {
    await expect(this.allProductsHeading).toBeVisible();
    await expect(this.productsList).toBeVisible();
  }

  async clickFirstViewProduct() {
    await this.firstViewProductLink.click();
  }

  async verifyProductDetailVisible() {
    await expect(this.productName).toBeVisible();
    await expect(this.productCategory).toBeVisible();
    await expect(this.productPrice).toBeVisible();
    await expect(this.productAvailability).toBeVisible();
    await expect(this.productCondition).toBeVisible();
    await expect(this.productBrand).toBeVisible();
  }
}