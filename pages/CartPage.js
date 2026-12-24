export class CartPage {
  constructor(page) {
    this.page = page;
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  getProduct(productName) {
    return this.page.getByText(productName, { exact: true });
  }

  async startCheckout() {
    await this.checkoutButton.click();
  }
}