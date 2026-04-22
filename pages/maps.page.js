/**
 * MapsPage - Page Object for Highcharts Marker Cluster Map demo
 * URL: https://www.highcharts.com/docs/maps/marker-clusters
 */
export class MapsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  iframe(index = 0) {
    return this.page.frameLocator('iframe[title="Highcharts example"]').nth(index);
  }

  async navigate(baseUrl) {
    await this.page.goto(baseUrl, { waitUntil: 'domcontentloaded' });

    // Dismiss cookie consent if present
    await this._dismissCookieConsent();
    await this.page.waitForTimeout(2000);
  }

  async _dismissCookieConsent() {
    const selectors = [
      'button:has-text("Accept All")',
      '#onetrust-accept-btn-handler',
      '.osano-cm-button--accept',
      'button[aria-label="Accept All"]',
      // CybotCookiebot (Highcharts cookie banner)
      '#CybotCookiebotDialogBodyLevelDetailsButton',
      'button[id="CybotCookiebotDialogBodyLevelDetailsButton"]',
      '#CybotCookiebotDialogBodyLevelYesButton',
      'button[id="CybotCookiebotDialogBodyLevelYesButton"]',
    ];
    for (const sel of selectors) {
      const btn = this.page.locator(sel).first();
      try {
        if (await btn.isVisible({ timeout: 3000 })) {
          await btn.click();
          await this.page.waitForTimeout(1000);
          return;
        }
      } catch {
        // continue
      }
    }
  }

  async waitForPoints(iframeIndex = 1, timeout = 60000) {
    // Try iframe index 1 (optimized-kmeans) first, then 0 (europe)
    let lastError;
    for (const idx of [iframeIndex, iframeIndex === 1 ? 0 : 1]) {
      try {
        const frame = this.iframe(idx);
        await frame.locator('.highcharts-point').first().waitFor({ state: 'visible', timeout });
        return { frame, index: idx };
      } catch (e) {
        lastError = e;
      }
    }
    throw lastError;
  }

  getChartTitle(frame) {
    return frame.locator('text.highcharts-title').last();
  }

  getMapContainer(frame) {
    return frame.locator('.highcharts-container').last();
  }

  getClusterLabel(frame, clusterNumber) {
    // Target the cluster label group in the mappoint series that contains the number text.
    // The cluster label is a <g> (not <text>) with cursor:pointer and a data-z-index attribute.
    // Using has-text on the group targets descendants including the inner <text> element.
    return frame.locator(`g.highcharts-mappoint-series g.highcharts-label:has-text("${clusterNumber}")`);
  }

  getIndividualPoint(mapContainer) {
    return mapContainer.locator(
      'g.highcharts-markers path.highcharts-point:not(.highcharts-cluster-point)'
    ).first();
  }

  getClusterText(mapContainer) {
    return mapContainer.locator('g.highcharts-markers text').first();
  }
}
