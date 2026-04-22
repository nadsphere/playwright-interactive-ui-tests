/**
 * ChartsPage - Page Object for Kendo React Pie Chart demo
 * URL: https://www.telerik.com/kendo-react-ui/components/charts/series-types/pie
 *
 * Note: The pie chart demo is embedded in an iframe with title="Demo".
 * The chart loads dynamically after page navigation.
 */
export class ChartsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  iframe() {
    return this.page.frameLocator('iframe[title="Demo"]');
  }

  async navigate(baseUrl) {
    await this.page.goto(baseUrl);
    // Wait for the iframe to be present in the DOM
    await this.page.waitForSelector('iframe[title="Demo"]', { state: 'attached', timeout: 10000 });
  }

  async waitForChart(timeout = 60000) {
    const frame = this.iframe();
    // Scroll the iframe into view — demos load lazily when they enter the viewport
    await this.page.evaluate(() => {
      const iframe = document.querySelector('iframe[title="Demo"]');
      if (iframe) iframe.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    await this.page.waitForTimeout(2000);
    // Wait for chart to appear
    await frame.locator('.k-chart').waitFor({ timeout, state: 'visible' });
  }

  getChart(frame) {
    return frame.locator('.k-chart');
  }

  getChartTitle(frame, chartTitle) {
    // The chart title is a <text> element with no specific class — use getByText
    return frame.getByText(chartTitle);
  }

  getPieLabels(frame) {
    // The pie slice labels are <text> elements inside the chart
    return frame.locator('text', { hasText: 'years old' });
  }
}
