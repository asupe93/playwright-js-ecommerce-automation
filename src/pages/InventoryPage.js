export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.pageTitle = page.getByTestId('title');
    this.inventoryItems = page.getByTestId('inventory-item');
    this.sortDropdown = page.getByTestId('product-sort-container');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async getProductCount() {
    return this.inventoryItems.count();
  }

  async getPrices() {
    const priceTexts = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return priceTexts.map((price) => Number(price.replace('$', '').trim()));
  }

  async sortBy(value) {
    await this.sortDropdown.selectOption(value);
  }

  async addProductToCart(productName) {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
  }

  async removeProductFromCart(productName) {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Remove' }).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}
