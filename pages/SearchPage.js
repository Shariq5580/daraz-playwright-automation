class SearchPage {
  constructor(page) {
    this.page = page;
  }

  async verifySearchResults() {
    await this.page.waitForLoadState('domcontentloaded');

    return await this.page.title();
  }
}

module.exports = { SearchPage };
