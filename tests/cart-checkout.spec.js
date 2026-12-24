import { test, expect } from '../src/fixtures/testFixtures.js';
import { users, customer } from '../src/test-data/credentials.js';

const productToBuy = 'Sauce Labs Backpack';

async function logInAndOpenCart({ loginPage, inventoryPage }) {
  await loginPage.goto();
  await loginPage.login(users.standard.username, users.standard.password);
  await inventoryPage.addProductToCart(productToBuy);
  await inventoryPage.openCart();
}

test.describe('Cart and checkout', () => {
  test('cart displays the product added from inventory', async ({ loginPage, inventoryPage, cartPage }) => {
    await logInAndOpenCart({ loginPage, inventoryPage });

    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartItems.first()).toContainText(productToBuy);
  });

  test('customer can complete a checkout successfully', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    await logInAndOpenCart({ loginPage, inventoryPage });
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInformation(customer);
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByTestId('payment-info-label')).toBeVisible();
    await checkoutPage.finishOrder();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('checkout requires a first name', async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await logInAndOpenCart({ loginPage, inventoryPage });
    await cartPage.proceedToCheckout();
    await checkoutPage.continueToOverview();

    await expect(checkoutTage.errorMessage).toContainText('First Name is required');
  });
});
