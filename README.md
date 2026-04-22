# Interactive UI Test Suite

End-to-end UI automation suite covering interactive charts, finance dashboards, and map visualizations — built with [Playwright](https://playwright.dev/).

## Tests

### Charts — Kendo React

**Team Efficiency Chart** (`tests/charts/team-efficiency.spec.js`)
> Navigates to the Team Efficiency chart on the Coffee Warehouse app, clicks the Trend tab, and for each team verifies that hovering the March 2020 data point triggers a tooltip displaying "MARCH 2020".

**World Population Pie Chart** (`tests/charts/pie-chart.spec.js`)
> Validates the pie chart renders with the correct title, all five age-group slices appear, and each label displays its expected percentage value.

### Finance Dashboard — Kendo React

**Stock List** (`tests/finance/stock-list.spec.js`)
> Navigates to the Finance Portfolio, switches to the Stock List tab, unchecks SNAP, searches for and adds INTC via the dropdown, then asserts the stock appears in the grid and the checkbox is present.

**Virtualized Tab — PDF Export** (`tests/finance/virtualized-tab.spec.js`)
> Clicks "Export to PDF" on the Virtualized tab and asserts the downloaded file is named `export.pdf` with a non-zero file size.

**Virtualized Tab — Row Drill-down** (`tests/finance/virtualized-tab.spec.js`)
> Filters the virtualized grid by customer ID `ALFKI`, expands the detail row (+), and asserts the address fields render and the product sub-table contains the expected row (product ID, unit price, quantity, discount).

### Maps — Highcharts

**Marker Cluster Map** (`tests/maps/cluster-map.spec.js`)
> Validates that hovering a cluster marker on a Highcharts K-Means map expands it and reveals the individual points beneath it.

## Tech Stack

- **Playwright** (`@playwright/test` v1.59.1) — browser automation and assertions
- **JavaScript** (ES modules)

## Project Structure

```
.
├── pages/                        # Page Object Model classes
│   ├── charts.page.js
│   ├── coffee-warehouse.page.js
│   ├── finance-portfolio.page.js
│   └── maps.page.js
│
├── tests/
│   ├── charts/
│   │   ├── pie-chart.spec.js
│   │   └── team-efficiency.spec.js
│   ├── finance/
│   │   ├── stock-list.spec.js
│   │   └── virtualized-tab.spec.js
│   ├── maps/
│   │   └── cluster-map.spec.js
│   └── utils/
│       └── test-data.js         # Centralized test data
│
├── playwright.config.js
├── package.json
└── package-lock.json
```

## Design Decisions

- **Page Object Model (POM)** — all locators live in `pages/` classes. Specs import and call methods, keeping selectors out of test logic.
- **Centralized test data** — `test-data.js` is the single source of truth for URLs, expected values, and grid data.
- **AAA structure** — each test follows Arrange → Act → Assert, making steps scannable.
- **`frameLocator`** — used to interact with iframe-embedded demos from Telerik and Highcharts.
- **`test.info().pageObject`** — stores the page object on `test.info()` so `beforeEach` and the test body share the same instance cleanly.
- **Fresh page context per test** — the Stock List test creates a fresh page via `page.context().newPage()` to ensure complete component state isolation between parallel test runs on the same worker.
- **`pressSequentially` for Kendo filter inputs** — character-by-character typing is used on the stock dropdown filter instead of `fill()`, because Kendo React's MultiSelect filter requires native `input` events to update its filtered list reliably under CPU contention.
- **`test.use()` for worker fixtures** — the Highcharts test uses `test.use()` to configure a Chrome user agent once per worker, avoiding context lifecycle complexity.
- **No production dependencies** — pure test suite, zero runtime dependencies.

## Getting Started

```bash
npm install
npx playwright install

# Run all tests (headless, 4 workers)
npm test

# Run with Playwright UI
npm run test:ui

# Open latest HTML report
npm run report
```

## Technical Notes

**Iframe-based demos (Kendo React)**
The pie chart demo is served in an iframe that loads lazily when scrolled into the viewport. The test scrolls the iframe into view before waiting for the chart to render. The stock dropdown's filter input is selected by its accessible role (`getByRole('textbox', { name: 'Filter' })`).

**Highcharts (cluster map)**
Highcharts returns 403 for headless browser requests. The test uses `test.use({ userAgent: '...' })` to set a Chrome user agent on the worker, bypassing the block without creating a custom browser context. A cookie consent dialog (CybotCookiebot) is dismissed automatically by the page object before any chart interactions.

**Stock List — parallel isolation**
The stock-list test creates a fresh page context (`page.context().newPage()`) per `beforeEach` and closes it in `afterEach`. This prevents the Kendo React component's internal state from leaking between parallel test runs on the same worker. A cookie consent dialog on the Kendo demo pages is automatically dismissed before any test interactions.
