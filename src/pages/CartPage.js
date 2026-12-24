export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async getProductNames() {
    return this.page.locator('[data-test="inventory-item-name"]').allTextContents();
  }

  async removeProduct(productName) {
    const product = this.cartItems.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}
