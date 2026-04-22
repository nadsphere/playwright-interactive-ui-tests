import { test, expect } from '@playwright/test';
import { ChartsPage } from '../../pages/charts.page.js';
import { testData } from '../../utils/test-data.js';

const { baseUrl, chartTitle, chartData } = testData.chartSeriesPie;

test.describe('Kendo React Pie Chart — World Population', () => {

  test('should display correct chart title and all pie slice labels', async ({ page }) => {
    // Arrange
    const chartsPage = new ChartsPage(page);

    // Act — navigate and wait for the chart to appear
    await chartsPage.navigate(baseUrl);
    await chartsPage.waitForChart();

    const frame = chartsPage.iframe();
    const chart = chartsPage.getChart(frame);

    // Assert — chart renders visually (SVG path elements present)
    await expect(chart.locator('svg')).toBeVisible();
    const pieSliceCount = await chart.locator('path').count();
    expect(pieSliceCount).toBeGreaterThan(0);

    // Assert — chart title
    await expect(chartsPage.getChartTitle(frame, chartTitle)).toHaveText(chartTitle);

    // Assert — each pie slice label matches expected data
    const pieLabels = chartsPage.getPieLabels(frame);
    const expectedValues = new Set(Object.values(chartData));
    const labelCount = await pieLabels.count();

    expect(labelCount).toBeGreaterThan(0);

    for (let i = 0; i < labelCount; i++) {
      const text = await pieLabels.nth(i).textContent();
      expect(expectedValues.has(text)).toBeTruthy();
    }
  });
});
