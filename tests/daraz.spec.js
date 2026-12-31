const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');
const { ProductPage } = require('../pages/ProductPage');

test('Daraz product search, brand filter, price filter and shipping verification', async ({ page }) => {
  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);
  const productPage = new ProductPage(page);

  // Step 1: Open Daraz and search for electronics
  await homePage.open();
  await homePage.searchProduct('electronic');

  // Step 2: Select Iqbal Electronics brand
  await page.getByRole('checkbox', { name: 'Iqbal Electronics' }).check();

  // Step 3: Apply price range
  await page.getByRole('spinbutton', { name: 'Min' }).fill('500');
  await page.getByRole('spinbutton', { name: 'Max' }).fill('5000');
  await page.getByRole('button').nth(2).click();

  // Step 4: Verify search results page
  const pageTitle = await searchPage.verifySearchResults();
  expect(pageTitle).toBeTruthy();

  // Step 5: Open the first matching product
  await page.getByRole('link', { name: 'Digital Volt Protector with' }).first().click();

  // Step 6: Verify shipping options
  const shipping = await productPage.verifyShippingOptions();

  console.log('Shipping details:', shipping);
  console.log('Free shipping available:', shipping.freeShippingAvailable);

  expect(shipping.standardDelivery).toContain('Standard Delivery');
  expect(shipping.collectionPoint).toContain('Standard Collection Point');
});
