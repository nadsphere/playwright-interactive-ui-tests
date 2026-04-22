import { test, expect } from '@playwright/test';
import { CoffeeWarehousePage } from '../../pages/coffee-warehouse.page.js';
import { testData } from '../../utils/test-data.js';

const { baseUrl, chartTitle, tabTrend, monthLabel, teamData } =
  testData.reactCoffeeWarehouse;

test.describe('Kendo React Coffee Warehouse — Team Efficiency Chart', () => {

  test('should show correct tooltip on hover for each team in Trend chart (March 2020)', async ({ page }) => {
    // Arrange
    const coffeeWarehouse = new CoffeeWarehousePage(page);
    await coffeeWarehouse.navigate(baseUrl);
    await coffeeWarehouse.waitForChart();

    // Assert — chart title
    await expect(coffeeWarehouse.getTitleLocator(chartTitle)).toHaveText(chartTitle);

    // Act — click Trend tab
    const trendTab = coffeeWarehouse.getTabButton(tabTrend);
    await expect(trendTab).toBeVisible();
    await trendTab.click();
    await expect(coffeeWarehouse.chart).toBeVisible();

    // Assert — tooltip appears with correct month for each team
    for (const [, team] of Object.entries(teamData)) {
      const chartPoint = coffeeWarehouse.getChartPoint(team.ariaLabel, team.color);

      await expect(chartPoint).toBeVisible();
      await chartPoint.scrollIntoViewIfNeeded();

      const box = await chartPoint.boundingBox();
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);

      const tooltip = coffeeWarehouse.getTooltip();
      await expect(tooltip).toBeVisible({ timeout: 5000 });

      const tooltipText = await tooltip.innerText();
      // Verify the correct month label appears in the tooltip
      expect(tooltipText).toContain(monthLabel);
    }
  });
});
