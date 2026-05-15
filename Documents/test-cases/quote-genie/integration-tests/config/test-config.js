/**
 * Test Configuration for QuoteGenie Integration Tests
 * @file config/test-config.js
 * @version 1.0.0
 * @date 2026-05-13
 */

const config = {
  // Application settings
  appPath: 'file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html',
  baseURL: 'file:///c:/Users/ayush_utreja/Documents/QuoteGenie',
  
  // API settings
  apiBaseURL: 'https://api.quotable.io',
  apiTimeout: 10000,
  
  // Timeouts (in milliseconds)
  defaultTimeout: 30000,
  navigationTimeout: 30000,
  apiWaitTimeout: 10000,
  shortTimeout: 2000,
  
  // Retry settings
  maxRetries: 3,
  retryDelay: 1000,
  
  // Screenshot settings
  screenshotOnFailure: true,
  screenshotDir: '../test-results/screenshots',
  fullPageScreenshot: true,
  
  // Output settings
  outputDir: '../test-results',
  logLevel: 'info', // 'debug', 'info', 'warn', 'error'
  verboseLogging: true,
  
  // Test execution settings
  headless: false, // Set to true for CI/CD
  slowMo: 0, // Milliseconds to slow down Playwright operations
  
  // Test data
  testData: {
    validKeywords: ['happiness', 'success', 'wisdom', 'motivation', 'inspiration'],
    invalidInputs: ['', '   ', '\t\t'],
    specialCharacters: ['@#$%', '<script>', '\'DROP TABLE'],
    longInput: 'a'.repeat(101),
    maxLengthInput: 'a'.repeat(100),
    shortInput: 'a',
    noResultsKeyword: 'xyzabc123nonexistent'
  },
  
  // Selectors
  selectors: {
    searchInput: '#search-input',
    searchButton: '#search-btn',
    randomButton: '#random-btn',
    loadingIndicator: '#loading-indicator',
    errorMessage: '#error-message',
    errorText: '#error-text',
    errorClose: '#error-close',
    quotesContainer: '#quotes-container',
    quoteCard: '.quote-card',
    quoteText: '.quote-text',
    quoteAuthor: '.quote-author',
    quoteTags: '.quote-tags',
    quoteTag: '.quote-tag',
    copyButton: '.copy-btn',
    emptyState: '.empty-state',
    toast: '.toast'
  },
  
  // Expected values
  expectations: {
    minQuotes: 1,
    maxQuotes: 10,
    maxSearchTime: 2000, // 2 seconds
    maxRandomQuoteTime: 2000,
    copyOperationTime: 100, // milliseconds
    minTouchTargetSize: 44 // pixels
  },
  
  // Responsive breakpoints
  viewports: {
    mobile: { width: 375, height: 667 },
    mobileLarge: { width: 414, height: 896 },
    tablet: { width: 768, height: 1024 },
    desktop: { width: 1920, height: 1080 },
    smallMobile: { width: 320, height: 568 },
    largeDesktop: { width: 2560, height: 1440 }
  }
};

// Export for use in tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = config;
}
