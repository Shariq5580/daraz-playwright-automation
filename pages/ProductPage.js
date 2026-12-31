class ProductPage {
  constructor(page) {
    this.page = page;

    this.standardDelivery = page.locator('div').filter({
      hasText: /^Standard DeliveryGuaranteed by 5-9 JanRs\. 190$/
    }).nth(1);

    this.collectionPoint = page.locator('div').filter({
      hasText: /^Standard Collection PointGuaranteed by 5-9 JanRs\. 60$/
    }).nth(1);
  }

  async verifyShippingOptions() {
    await this.standardDelivery.waitFor({ state: 'visible' });
    await this.collectionPoint.waitFor({ state: 'visible' });

    const deliveryText = await this.standardDelivery.innerText();
    const collectionText = await this.collectionPoint.innerText();

    return {
      standardDelivery: deliveryText,
      collectionPoint: collectionText,
      freeShippingAvailable:
        /free/i.test(deliveryText) ||
        /free/i.test(collectionText)
    };
  }
}

module.exports = { ProductPage };
