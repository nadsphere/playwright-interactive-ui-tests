export const testData = {
  chartSeriesPie: {
    baseUrl: 'https://www.telerik.com/kendo-react-ui/components/charts/series-types/pie',
    iframeTitle: 'Demo',
    chartTitle: 'World Population by Broad Age Groups',
    chartData: {
      '0-14': '0-14 years old: 25.45%',
      '15-24': '15-24 years old: 15.52%',
      '25-54': '25-54 years old: 40.59%',
      '55-64': '55-64 years old: 9.11%',
      '65+': '65+ years old: 9.33%',
    },
  },

  mapDemoKMean: {
    baseUrl: 'https://www.highcharts.com/docs/maps/marker-clusters',
    iframeUrl: 'https://www.highcharts.com/samples/embed/maps/marker-clusters/optimized-kmeans',
    iframeTitle: 'Highcharts example',
    chartTitle: 'Optimalized K-Means algorithm',
    clusterPointNumber: '2',
  },

  reactCoffeeWarehouse: {
    baseUrl: 'https://telerik.github.io/kendo-react/react-coffee-warehouse',
    chartTitle: 'Team Efficiency',
    tabTrend: 'Trend',
    monthLabel: 'MARCH 2020',
    teamData: {
      'Ocean Team': { label: 'MARCH 2020\n4,813.5', ariaLabel: '4813.5', color: '#28B4C8' },
      'Organic Team': { label: 'MARCH 2020\n4,011.75', ariaLabel: '4011.75', color: '#55AB1D' },
      'Lemon Team': { label: 'MARCH 2020\n3,574.8', ariaLabel: '3574.8', color: '#F7C62F' },
      'Tiger Team': { label: 'MARCH 2020\n15,810', ariaLabel: '15810', color: '#FF6358' },
    },
  },

  reactFinancePortfolio: {
    baseUrl: 'https://telerik.github.io/kendo-react/kendo-react-finance-portfolio',
    pageTitle: 'My Stocks Portfolio',
    stockListTab: 'Stock List',
    virtualizedTab: 'Virtualized',
    stockToAdd: 'INTC',
    exportPdfButton: 'Export to PDF',
    expectedFileName: 'export.pdf',
    customerToExpand: {
      customerId: 'ALFKI',
      orderDate: 'Friday, October 3, 1997',
      info: {
        Street: 'Obere Str. 57',
        City: 'Berlin',
        Country: 'Germany',
        PostalCode: '12209',
      },
    },
    subTableRow: {
      productId: '63',
      unitPrice: '43.9',
      quantity: '20',
      discount: '0',
    },
  },
};
