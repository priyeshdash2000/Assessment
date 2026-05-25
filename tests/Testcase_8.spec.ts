import { test, expect } from '@playwright/test';
import { HomePage }    from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';


test('Testcase 08 - Verify All Products and product detail page', async ({ page }) => {
  const homePage     = new HomePage(page);
  const productsPage = new ProductsPage(page);

  // Step 2-3: Navigate and verify home page
  await homePage.goto();
  await homePage.verifyHomePageVisible();

  // Step 4: Click 'Products'
  await homePage.clickProducts();

  // Step 5-6: Verify All Products page and products list
  await productsPage.verifyAllProductsPageVisible();

  // Step 7: Click 'View Product' of first product
  await productsPage.clickFirstViewProduct();

  // Step 8: Verify URL changed to product detail page
  await expect(page).toHaveURL(/.*product_details.*/);

  // Step 9: Verify all product detail fields are visible
  await productsPage.verifyProductDetailVisible();
});