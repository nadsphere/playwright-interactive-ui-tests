import { test, expect } from '@playwright/test';
import { FinancePortfolioPage } from '../../pages/finance-portfolio.page.js';
import { testData } from '../../utils/test-data.js';

const { baseUrl, pageTitle, stockListTab, stockToAdd } =
  testData.reactFinancePortfolio;

test.describe('Kendo React Finance Portfolio — Stock List', () => {

  test.beforeEach(async ({ page }) => {
    // Create a fresh page context to ensure each test starts with a clean
    // component state, preventing parallel tests from interfering with each other.
    const freshPage = await page.context().newPage();
    const financePage = new FinancePortfolioPage(freshPage);
    await financePage.navigate(baseUrl);
    await financePage.waitForPage();
    await expect(financePage.getPageTitle(pageTitle)).toHaveText(pageTitle);
    await financePage.clickTab(stockListTab);

    // Store page object so test body can reuse it
    test.info().pageObject = financePage;
  });

  test.afterEach(() => {
    const info = test.info();
    if (info.pageObject) {
      const page = info.pageObject.page;
      info.pageObject = null;
      page.close().catch(() => {});
    }
  });

  test('should add INTC stock to the portfolio list and verify it appears in the grid', async () => {
    const financePage = test.info().pageObject;
    const page = financePage.page;

    // Uncheck SNAP to make room
    await financePage.getCheckbox('SNAP').uncheck();

    // Open the stock dropdown
    await financePage.getDropdownButton().click();

    // Wait for dropdown to open — the filter/search input has placeholder "Filter"
    const searchInput = page.getByRole('textbox', { name: 'Filter' });
    await searchInput.waitFor({ state: 'visible', timeout: 10000 });

    // Type INTC using pressSequentially (character-by-character input is more
    // reliable for Kendo React filter inputs under CPU contention)
    await searchInput.click();
    await searchInput.pressSequentially(stockToAdd, { delay: 80 });

    // Wait for the filtered INTC option to appear, then click it
    const option = page.locator(`li[role="option"]:has-text("INTC")`);
    await option.waitFor({ state: 'visible', timeout: 10000 });
    await option.click();

    // Close the dropdown — press Escape to dismiss it
    await page.keyboard.press('Escape');
    await page.waitForTimeout(500);

    // Wait for the grid to update — verify INTC appears in the grid body
    const gridBody = page.locator('.k-grid-content tbody').first();
    await expect(gridBody).toContainText('INTC', { timeout: 15000 });

    // Assert — INTC checkbox is now visible and can be checked
    const intcCheckbox = financePage.getCheckbox(stockToAdd.toUpperCase());
    await expect(intcCheckbox).toBeVisible({ timeout: 10000 });
    await intcCheckbox.check();
  });
});
