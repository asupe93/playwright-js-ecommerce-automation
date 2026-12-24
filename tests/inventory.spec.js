import { test, expect } from '../src/fixtures/testFixtures.js';
import { users } from '../src/test-data/credentials.js';

const productToTest = 'Sauce Labs Backpack';

test.describe('Product inventory', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
  });

  test('inventory page displays six products', async ({ inventoryPage }) => {
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems).toHaveCount(6);
  });

  test('products can be sorted by price from low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.getPrices();
    const expectedPrices = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expectedPrices);
  });

  test('adding and removing a product updates the cart badge', async ({ inventoryPage }) => {
    await inventoryPage.addProductToCart(productToTest);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeProductFromCart(productToTest);
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });
});
