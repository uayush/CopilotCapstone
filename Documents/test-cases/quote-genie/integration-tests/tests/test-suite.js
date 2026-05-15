/**
 * QuoteGenie Integration Test Suite
 * Consolidated tests covering critical scenarios from all features
 * 
 * @file test-suite.js
 * @version 1.0.0
 * @date 2026-05-13
 */

// This file contains the complete test suite as inline code for Playwright MCP execution

const testSuite = `
// =======================
// TEST CONFIGURATION
// =======================

const config = {
  appPath: 'file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html',
  selectors: {
    searchInput: '#search-input',
    searchButton: '#search-btn',
    randomButton: '#random-btn',
    loadingIndicator: '#loading-indicator',
    errorMessage: '#error-message',
    errorText: '#error-text',
    quotesContainer: '#quotes-container',
    quoteCard: '.quote-card',
    quoteText: '.quote-text',
    quoteAuthor: '.quote-author',
    copyButton: '.copy-btn',
    emptyState: '.empty-state',
    toast: '.toast'
  },
  timeouts: {
    default: 30000,
    api: 10000,
    short: 2000
  }
};

// =======================
// TEST HELPERS
// =======================

class TestHelpers {
  static assert(condition, message) {
    if (!condition) {
      throw new Error(\`❌ \${message}\`);
    }
  }

  static assertEquals(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(\`❌ \${message}\\nExpected: \${expected}\\nActual: \${actual}\`);
    }
  }

  static assertContains(text, substring, message) {
    if (!text || !text.includes(substring)) {
      throw new Error(\`❌ \${message}\\nText "\${text}" does not contain "\${substring}"\`);
    }
  }

  static assertGreaterThan(actual, threshold, message) {
    if (actual <= threshold) {
      throw new Error(\`❌ \${message}\\nExpected > \${threshold}, got \${actual}\`);
    }
  }

  static assertLessThan(actual, threshold, message) {
    if (actual >= threshold) {
      throw new Error(\`❌ \${message}\\nExpected < \${threshold}, got \${actual}\`);
    }
  }

  static assertInRange(actual, min, max, message) {
    if (actual < min || actual > max) {
      throw new Error(\`❌ \${message}\\nExpected between \${min} and \${max}, got \${actual}\`);
    }
  }

  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static createTestResult(testId, name, status, duration, details = {}) {
    return {
      testId,
      name,
      status,
      duration,
      timestamp: new Date().toISOString(),
      ...details
    };
  }

  static formatDuration(ms) {
    return ms < 1000 ? \`\${ms}ms\` : \`\${(ms / 1000).toFixed(2)}s\`;
  }
}

// =======================
// PAGE OBJECT MODEL
// =======================

class HomePage {
  constructor(page) {
    this.page = page;
    this.config = config;
  }

  async navigate() {
    await this.page.goto(config.appPath, { waitUntil: 'domcontentloaded', timeout: config.timeouts.default });
    await this.page.waitForSelector(config.selectors.searchInput, { state: 'visible', timeout: config.timeouts.default });
  }

  async search(keyword) {
    await this.page.fill(config.selectors.searchInput, keyword);
    await this.page.click(config.selectors.searchButton);
  }

  async clickRandom() {
    await this.page.click(config.selectors.randomButton);
  }

  async waitForResults() {
    await this.page.waitForSelector(config.selectors.loadingIndicator, { state: 'hidden', timeout: config.timeouts.api }).catch(() => {});
    await this.sleep(500);
  }

  async getQuoteCount() {
    return await this.page.locator(config.selectors.quoteCard).count();
  }

  async getQuotes() {
    const cards = await this.page.locator(config.selectors.quoteCard).all();
    const quotes = [];
    for (const card of cards) {
      const text = await card.locator(config.selectors.quoteText).textContent();
      const author = await card.locator(config.selectors.quoteAuthor).textContent();
      quotes.push({ text: text.trim(), author: author.replace('—', '').trim() });
    }
    return quotes;
  }

  async getErrorMessage() {
    try {
      const isVisible = await this.page.locator(config.selectors.errorMessage).isVisible();
      if (isVisible) {
        return await this.page.locator(config.selectors.errorText).textContent();
      }
    } catch (e) {}
    return null;
  }

  async hasEmptyState() {
    try {
      return await this.page.locator(config.selectors.emptyState).isVisible();
    } catch (e) {
      return false;
    }
  }

  async clickCopyButton(index = 0) {
    const buttons = await this.page.locator(config.selectors.copyButton).all();
    if (buttons.length > index) {
      await buttons[index].click();
      return true;
    }
    return false;
  }

  async waitForCopyConfirmation() {
    await this.sleep(500);
  }

  async isToastVisible() {
    try {
      return await this.page.locator(config.selectors.toast).isVisible();
    } catch (e) {
      return false;
    }
  }

  async sleep(ms) {
    return TestHelpers.sleep(ms);
  }

  async takeScreenshot(name) {
    try {
      await this.page.screenshot({ path: \`../test-results/screenshots/\${name}.png\`, fullPage: true });
    } catch (e) {
      console.warn('Screenshot failed:', e.message);
    }
  }
}

// =======================
// TEST CASES
// =======================

class IntegrationTests {
  constructor(page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.results = [];
  }

  // TC-001: Search with valid keyword returns results
  async testSearchHappyPath() {
    const testId = 'TC-001';
    const startTime = Date.now();
    
    try {
      TestHelpers.assert(true, 'Starting test...');
      console.log('\\n🧪 TC-001: Search with valid keyword returns results');
      
      await this.homePage.navigate();
      await this.homePage.takeScreenshot('tc-001-01-initial');
      
      await this.homePage.search('happiness');
      await this.homePage.waitForResults();
      await this.homePage.takeScreenshot('tc-001-02-results');
      
      const count = await this.homePage.getQuoteCount();
      TestHelpers.assertGreaterThan(count, 0, 'Should display at least 1 quote');
      TestHelpers.assertInRange(count, 1, 10, 'Should display 1-10 quotes');
      
      const quotes = await this.homePage.getQuotes();
      TestHelpers.assert(quotes.every(q => q.text && q.author), 'All quotes should have text and author');
      
      const duration = Date.now() - startTime;
      console.log(\`✅ PASS - Found \${count} quotes in \${TestHelpers.formatDuration(duration)}\`);
      
      return TestHelpers.createTestResult(testId, 'Search with valid keyword', 'PASS', duration, { quotesFound: count });
    } catch (error) {
      await this.homePage.takeScreenshot('tc-001-failure');
      const duration = Date.now() - startTime;
      console.log(\`❌ FAIL - \${error.message}\`);
      return TestHelpers.createTestResult(testId, 'Search with valid keyword', 'FAIL', duration, { error: error.message });
    }
  }

  // TC-002: Empty search shows validation error
  async testEmptySearchValidation() {
    const testId = 'TC-002';
    const startTime = Date.now();
    
    try {
      console.log('\\n🧪 TC-002: Empty search shows validation error');
      
      await this.homePage.navigate();
      await this.homePage.search('');
      await this.homePage.sleep(500);
      await this.homePage.takeScreenshot('tc-002-error');
      
      const error = await this.homePage.getErrorMessage();
      TestHelpers.assertContains(error, 'Please enter a keyword', 'Should show validation error');
      
      const count = await this.homePage.getQuoteCount();
      TestHelpers.assertEquals(count, 0, 'Should not display any quotes');
      
      const duration = Date.now() - startTime;
      console.log(\`✅ PASS - Validation error displayed in \${TestHelpers.formatDuration(duration)}\`);
      
      return TestHelpers.createTestResult(testId, 'Empty search validation', 'PASS', duration);
    } catch (error) {
      await this.homePage.takeScreenshot('tc-002-failure');
      const duration = Date.now() - startTime;
      console.log(\`❌ FAIL - \${error.message}\`);
      return TestHelpers.createTestResult(testId, 'Empty search validation', 'FAIL', duration, { error: error.message });
    }
  }

  // TC-003: Random quote feature works
  async testRandomQuote() {
    const testId = 'TC-003';
    const startTime = Date.now();
    
    try {
      console.log('\\n🧪 TC-003: Random quote feature works');
      
      await this.homePage.navigate();
      await this.homePage.clickRandom();
      await this.homePage.waitForResults();
      await this.homePage.takeScreenshot('tc-003-random');
      
      const count = await this.homePage.getQuoteCount();
      TestHelpers.assertEquals(count, 1, 'Should display exactly 1 random quote');
      
      const quotes = await this.homePage.getQuotes();
      TestHelpers.assert(quotes[0].text && quotes[0].author, 'Quote should have text and author');
      
      const duration = Date.now() - startTime;
      console.log(\`✅ PASS - Random quote displayed in \${TestHelpers.formatDuration(duration)}\`);
      
      return TestHelpers.createTestResult(testId, 'Random quote feature', 'PASS', duration);
    } catch (error) {
      await this.homePage.takeScreenshot('tc-003-failure');
      const duration = Date.now() - startTime;
      console.log(\`❌ FAIL - \${error.message}\`);
      return TestHelpers.createTestResult(testId, 'Random quote feature', 'FAIL', duration, { error: error.message });
    }
  }

  // TC-004: Copy quote functionality
  async testCopyQuote() {
    const testId = 'TC-004';
    const startTime = Date.now();
    
    try {
      console.log('\\n🧪 TC-004: Copy quote to clipboard');
      
      await this.homePage.navigate();
      await this.homePage.search('success');
      await this.homePage.waitForResults();
      
      const copySuccess = await this.homePage.clickCopyButton(0);
      TestHelpers.assert(copySuccess, 'Copy button should exist and be clickable');
      
      await this.homePage.waitForCopyConfirmation();
      await this.homePage.takeScreenshot('tc-004-copied');
      
      const toastVisible = await this.homePage.isToastVisible();
      TestHelpers.assert(toastVisible, 'Toast notification should appear');
      
      const duration = Date.now() - startTime;
      console.log(\`✅ PASS - Copy functionality works in \${TestHelpers.formatDuration(duration)}\`);
      
      return TestHelpers.createTestResult(testId, 'Copy quote functionality', 'PASS', duration);
    } catch (error) {
      await this.homePage.takeScreenshot('tc-004-failure');
      const duration = Date.now() - startTime;
      console.log(\`❌ FAIL - \${error.message}\`);
      return TestHelpers.createTestResult(testId, 'Copy quote functionality', 'FAIL', duration, { error: error.message });
    }
  }

  // TC-005: Search performance
  async testSearchPerformance() {
    const testId = 'TC-005';
    const startTime = Date.now();
    
    try {
      console.log('\\n🧪 TC-005: Search performance within SLA');
      
      await this.homePage.navigate();
      
      const searchStart = Date.now();
      await this.homePage.search('wisdom');
      await this.homePage.waitForResults();
      const searchDuration = Date.now() - searchStart;
      
      await this.homePage.takeScreenshot('tc-005-results');
      
      TestHelpers.assertLessThan(searchDuration, 3000, \`Search should complete within 3s, took \${searchDuration}ms\`);
      
      const duration = Date.now() - startTime;
      console.log(\`✅ PASS - Search completed in \${TestHelpers.formatDuration(searchDuration)}\`);
      
      return TestHelpers.createTestResult(testId, 'Search performance', 'PASS', duration, { searchDuration: \`\${searchDuration}ms\` });
    } catch (error) {
      const duration = Date.now() - startTime;
      console.log(\`❌ FAIL - \${error.message}\`);
      return TestHelpers.createTestResult(testId, 'Search performance', 'FAIL', duration, { error: error.message });
    }
  }

  // Run all tests
  async runAll() {
    console.log('\\n' + '='.repeat(80));
    console.log('🚀 STARTING QUOTEGENIE INTEGRATION TESTS');
    console.log('='.repeat(80));
    console.log(\`⏰ Started: \${new Date().toISOString()}\`);
    console.log(\`📍 App: \${config.appPath}\`);
    
    this.results = [
      await this.testSearchHappyPath(),
      await this.testEmptySearchValidation(),
      await this.testRandomQuote(),
      await this.testCopyQuote(),
      await this.testSearchPerformance()
    ];
    
    this.printSummary();
    
    return this.results;
  }

  printSummary() {
    const total = this.results.length;
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = this.results.filter(r => r.status === 'FAIL').length;
    const passRate = ((passed / total) * 100).toFixed(1);
    const totalDuration = this.results.reduce((sum, r) => sum + r.duration, 0);
    
    console.log('\\n' + '='.repeat(80));
    console.log('📊 TEST EXECUTION SUMMARY');
    console.log('='.repeat(80));
    console.log(\`Total Tests:     \${total}\`);
    console.log(\`✅ Passed:       \${passed}\`);
    console.log(\`❌ Failed:       \${failed}\`);
    console.log(\`📈 Pass Rate:    \${passRate}%\`);
    console.log(\`⏱️  Total Time:   \${TestHelpers.formatDuration(totalDuration)}\`);
    console.log('='.repeat(80));
    
    console.log('\\n📋 Individual Results:');
    this.results.forEach((result, idx) => {
      const icon = result.status === 'PASS' ? '✅' : '❌';
      console.log(\`\${idx + 1}. \${icon} \${result.testId}: \${result.name} (\${TestHelpers.formatDuration(result.duration)})\`);
      if (result.error) console.log(\`   Error: \${result.error}\`);
    });
  }
}

// =======================
// MAIN EXECUTION
// =======================

async function runTests(page) {
  const testRunner = new IntegrationTests(page);
  const results = await testRunner.runAll();
  
  console.log('\\n✅ Test execution complete!');
  console.log(\`📄 Results: \${JSON.stringify(results, null, 2)}\`);
  
  return results;
}
`;

module.exports = testSuite;
