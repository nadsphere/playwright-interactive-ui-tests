/**
 * FinancePortfolioPage - Page Object for Kendo React Finance Portfolio demo
 * URL: https://telerik.github.io/kendo-react/kendo-react-finance-portfolio
 */
export class FinancePortfolioPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
  }

  async navigate(baseUrl) {
    await this.page.goto(baseUrl);
    await this.page.waitForLoadState('networkidle');
  }

  async waitForPage() {
    await this.page.waitForSelector('h1', { state: 'visible' });
  }

  getPageTitle(pageTitle) {
    return this.page.locator('h1').filter({ hasText: pageTitle });
  }

  // --- Tabs ---
  clickTab(tabText) {
    return this.page.locator('span', { hasText: tabText }).click();
  }

  // --- Stock List Tab ---
  getCheckbox(id) {
    return this.page.locator(`#checkbox-${id}`);
  }

  getDropdownButton() {
    return this.page.locator(
      'button.k-button.k-button-md.k-button-solid.k-button-solid-base.k-icon-button.k-input-button'
    );
  }

  // --- Virtualized Tab ---
  getExportPdfButton(exportPdfButton) {
    return this.page.locator(`button[title="${exportPdfButton}"]`);
  }

  getCustomerFilterInput() {
    return this.page.locator('input[aria-label="customerID Filter"]');
  }

  getCustomerRow(customerId, orderDate) {
    return this.page.locator(`tr:has-text("${customerId}"):has-text("${orderDate}")`);
  }

  getExpandButton(rowLocator) {
    return rowLocator.locator('a[aria-label="Expand detail row"]');
  }

  getCustomerDetailSection() {
    // Detail section is rendered as a tr.k-detail-row with a section inside
    return this.page.locator('tr.k-detail-row section');
  }
}
