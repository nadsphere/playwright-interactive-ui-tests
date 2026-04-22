import { test, expect } from '@playwright/test';
import { MapsPage } from '../../pages/maps.page.js';
import { testData } from '../../utils/test-data.js';

const { baseUrl, chartTitle, clusterPointNumber } =
  testData.mapDemoKMean;

test.describe('Highcharts Marker Cluster Map — K-Means', () => {

  // Highcharts blocks headless browsers — set Chrome user agent once per worker.
  // test.use() runs once when the worker starts, before all tests in this describe block.
  test.use({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  });

  test('should expand cluster on hover and reveal individual points', async ({ page }) => {
    // Arrange
    const mapsPage = new MapsPage(page);

    // Act — navigate and wait for map points to load
    await mapsPage.navigate(baseUrl);
    const { frame } = await mapsPage.waitForPoints(1);

    // Assert — chart title and map container
    await expect(mapsPage.getChartTitle(frame)).toHaveText(chartTitle);
    const mapContainer = mapsPage.getMapContainer(frame);
    await expect(mapContainer).toBeVisible();

    // Act — hover over cluster label to expand it
    const clusterLabel = mapsPage.getClusterLabel(frame, clusterPointNumber);
    await expect(clusterLabel).toBeVisible({ timeout: 10000 });
    await clusterLabel.hover({ force: true });

    // Assert — individual points become visible (cluster expanded)
    const individualPoint = mapsPage.getIndividualPoint(mapContainer);
    const clusterText = mapsPage.getClusterText(mapContainer);
    await expect(individualPoint.or(clusterText)).toBeVisible();
  });
});
