export class ProductsPage {
  constructor(page) {
    this.backpackButton = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addBackpackToCart() {
    await this.backpackButton.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}