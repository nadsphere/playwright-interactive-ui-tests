import { test, expect } from '@playwright/test';
import { FinancePortfolioPage } from '../../pages/finance-portfolio.page.js';
import { testData } from '../../utils/test-data.js';

const {
  baseUrl,
  pageTitle,
  virtualizedTab,
  exportPdfButton,
  expectedFileName,
  customerToExpand,
  subTableRow,
} = testData.reactFinancePortfolio;

test.describe('Kendo React Finance Portfolio — Virtualized Tab', () => {

  test.beforeEach(async ({ page }) => {
    // Arrange — shared navigation + tab switch
    const financePage = new FinancePortfolioPage(page);
    await financePage.navigate(baseUrl);
    await financePage.waitForPage();
    await expect(financePage.getPageTitle(pageTitle)).toHaveText(pageTitle);
    await financePage.clickTab(virtualizedTab);

    // Store page object on `testInfo` so test body can reuse it
    test.info().pageObject = financePage;
  });

  test.afterEach(() => {
    const info = test.info();
    if (info.pageObject) {
      delete info.pageObject;
    }
  });

  test('should export virtualized grid to PDF and verify downloaded file', async ({ page }) => {
    const financePage = test.info().pageObject;

    // Assert — export button is visible
    const exportBtn = financePage.getExportPdfButton(exportPdfButton);
    await exportBtn.waitFor({ state: 'visible' });

    // Act — trigger PDF download
    const downloadPromise = page.waitForEvent('download', { timeout: 30000 });
    await exportBtn.click();
    const download = await downloadPromise;

    // Assert — filename and file size
    expect(download.suggestedFilename()).toBe(expectedFileName);
    const downloadPath = await download.path();
    expect(downloadPath).not.toBeNull();
    expect(downloadPath.length).toBeGreaterThan(0);
  });

  test('should filter by customer ID, expand row, and verify sub-table product data', async ({ page }) => {
    const financePage = test.info().pageObject;

    // Assert — filter input is visible
    await financePage.getCustomerFilterInput().waitFor({ state: 'visible' });

    // Act — filter by customer ID
    const { customerId, orderDate } = customerToExpand;
    const filterInput = financePage.getCustomerFilterInput();
    await expect(filterInput).toBeVisible();
    await filterInput.fill(customerId);

    // Assert — the filtered row appears in the grid
    const rowCustomerGrid = financePage.getCustomerRow(customerId, orderDate);
    await expect(rowCustomerGrid).toBeVisible();

    // Act — expand the detail row
    const expandButton = financePage.getExpandButton(rowCustomerGrid);
    await expect(expandButton).toBeVisible();
    await expandButton.click();

    // Assert — detail section renders after expand
    const detailSection = financePage.getCustomerDetailSection();
    await expect(detailSection).toBeVisible({ timeout: 10000 });

    // Assert — each customer info field is visible
    const expectedValues = Object.values(customerToExpand.info);
    for (const expected of expectedValues) {
      const field = page.getByText(expected, { exact: false });
      await expect(field.first()).toBeVisible();
    }

    // Assert — sub-table product row using all four values for uniqueness
    // target the row with class k-master-row to avoid matching detail rows
    const subTableRowLocator = page.locator(
      `.k-master-row:has-text("${subTableRow.productId}"):has-text("${subTableRow.unitPrice}"):has-text("${subTableRow.quantity}"):has-text("${subTableRow.discount}")`
    );
    await expect(subTableRowLocator).toBeVisible();

    const cells = subTableRowLocator.locator('td');
    await expect(cells.nth(0)).toHaveText(subTableRow.productId);
    await expect(cells.nth(1)).toHaveText(subTableRow.unitPrice);
    await expect(cells.nth(2)).toHaveText(subTableRow.quantity);
    await expect(cells.nth(3)).toHaveText(subTableRow.discount);
  });
});
