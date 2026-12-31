class HomePage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder('Search in Daraz');
    this.searchButton = page.locator('button[type="submit"]');
  }

  async open() {
    await this.page.goto('https://www.daraz.pk/');
  }

  async searchProduct(product) {
    await this.searchBox.fill(product);
    await this.searchBox.press('Enter');
  }
}

module.exports = { HomePage };
