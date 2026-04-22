/**
 * CoffeeWarehousePage - Page Object for Kendo React Coffee Warehouse demo
 * URL: https://telerik.github.io/kendo-react/react-coffee-warehouse
 */
export class CoffeeWarehousePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.chart = page.locator('.k-chart');
  }

  async navigate(baseUrl) {
    await this.page.goto(baseUrl);
  }

  async waitForChart(timeout = 10000) {
    await this.page.waitForSelector('.k-chart', { state: 'visible', timeout });
  }

  getTitleLocator(chartTitle) {
    return this.page.locator('h3.card-title', { hasText: chartTitle });
  }

  getTabButton(tabName) {
    return this.page.locator('button', { hasText: tabName });
  }

  getChartPoint(ariaLabelValue, color) {
    return this.page.locator(
      `circle[aria-roledescription="Point"][aria-label="${ariaLabelValue}"][stroke="${color}"]`
    );
  }

  getTooltip() {
    return this.page.locator('.k-animation-container.k-chart-tooltip-wrapper');
  }
}
