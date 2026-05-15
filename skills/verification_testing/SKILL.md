# Verification Testing Skill

**Skill Name**: verification_testing  
**Version**: 1.0.0  
**Domain**: Software Testing & Quality Assurance  
**Expertise**: Gherkin BDD, Playwright Automation, Test Reporting

---

## Skill Purpose

This skill provides comprehensive testing methodologies for:
- Manual test case generation in Gherkin (BDD) format
- Integration test development with Playwright
- Automated test execution using Playwright MCP
- Test execution reporting with metrics and insights

## When to Use This Skill

Use this skill when:
- ✅ User asks to generate test cases
- ✅ User requests integration tests
- ✅ User wants to execute automated tests
- ✅ User needs a test report
- ✅ User mentions "verify", "test", "QA", "quality assurance"
- ✅ User wants to validate application functionality
- ✅ User asks about Gherkin, BDD, or Playwright

**Trigger Keywords**: test, verify, QA, quality, gherkin, playwright, automation, test cases, test report, integration tests

---

## Core Competencies

### 1. Test Case Generation (Gherkin BDD)

**Methodology**: Given-When-Then Pattern

#### Process:

**Step 1: Analyze Requirements**
- Read requirements document (requirements.md)
- Extract functional requirements (FR-1, FR-2, etc.)
- Identify acceptance criteria
- Note edge cases and boundary conditions
- List user personas and use cases

**Step 2: Design Test Scenarios**

For each functional requirement, create:

**a) Happy Path Scenarios**
```gherkin
Scenario: User successfully completes primary use case
  Given [optimal preconditions]
  When [expected user action]
  Then [successful outcome]
```

**b) Edge Case Scenarios**
```gherkin
Scenario: System handles boundary conditions
  Given [boundary condition setup]
  When [action at boundary]
  Then [appropriate handling]
```

**c) Negative Test Scenarios**
```gherkin
@negative
Scenario: System rejects invalid input
  Given [normal state]
  When [invalid action]
  Then [error message displayed]
  And [system remains stable]
```

**d) Parameterized Scenarios**
```gherkin
Scenario Outline: Multiple inputs tested
  Given [setup with <parameter>]
  When [action with <parameter>]
  Then [result with <expected>]
  
  Examples:
    | parameter | expected |
    | value1    | result1  |
    | value2    | result2  |
```

**Step 3: Add Test Metadata**

Tag each scenario:
- `@smoke` - Critical path tests for smoke testing
- `@regression` - Tests for regression suite
- `@critical` - High-priority tests
- `@high`, `@medium`, `@low` - Priority levels
- `@negative` - Negative test scenarios
- `@edge-case` - Boundary condition tests
- `@{feature-name}` - Feature-specific tag

**Step 4: Organize Test Suites**

Group scenarios by feature:
```
manual-tests/
├── authentication.feature    # All auth-related scenarios
├── search.feature           # Search functionality
├── navigation.feature       # Navigation tests
└── test-suite.md           # Index and execution guide
```

#### Gherkin Best Practices:

✅ **DO**:
- Write in business language (not technical implementation)
- Keep scenarios independent (no shared state)
- Use Background for common setup steps
- One feature per file
- Focus on user behavior, not UI implementation
- Use present tense
- Be specific but not verbose

❌ **DON'T**:
- Reference specific UI elements (button IDs, CSS classes)
- Create dependencies between scenarios
- Mix multiple features in one file
- Write implementation details in scenarios
- Use technical jargon
- Make scenarios too long (max 5-7 steps)

#### Example: Complete Feature File

```gherkin
Feature: Quote Search Functionality
  As a user seeking inspiration
  I want to search for quotes by keyword
  So that I can find relevant inspirational content

  Background:
    Given the user is on the QuoteGenie homepage
    And the application has loaded successfully

  @smoke @critical @search
  Scenario: Search for quotes with valid keyword
    Given the user sees the search input field
    When the user enters "happiness" in the search field
    And the user clicks the search button
    Then the loading indicator appears briefly
    And the search results display within 2 seconds
    And at least 1 quote is displayed
    And each quote shows the quote text and author name
    And each quote has a copy button

  @regression @search
  Scenario: Search results are relevant to keyword
    Given the user is on the search page
    When the user searches for "success"
    Then all displayed quotes contain content related to "success"
    And quotes are ordered by relevance

  @smoke @negative @validation
  Scenario: Search with empty input shows validation error
    Given the user is on the search page
    When the user clicks the search button without entering text
    Then an error message "Please enter a keyword" is displayed
    And the error message has role "alert"
    And no search results are shown
    And the search input field is focused

  @regression @negative @validation
  Scenario: Search with only whitespace shows validation error
    Given the user is on the search page
    When the user enters "   " in the search field
    And the user clicks the search button
    Then an error message "Please enter a keyword" is displayed
    And no search results are shown

  @regression @edge-case @search
  Scenario Outline: Search with special characters
    Given the user is on the search page
    When the user enters "<input>" in the search field
    And the user clicks the search button
    Then the system handles the input gracefully
    And <expected_outcome>
    
    Examples:
      | input       | expected_outcome                          |
      | @#$%^&*     | "No results found" message displays       |
      | "happiness" | Search executes with quotes               |
      | 123456      | Search executes (numbers allowed)         |
      | a           | Search executes with single character     |

  @regression @boundary @validation
  Scenario: Search with maximum length input
    Given the user is on the search page
    When the user enters a 100 character string
    And the user clicks the search button
    Then the search executes successfully
    And results are displayed if available

  @negative @boundary @validation
  Scenario: Search with over-limit input shows error
    Given the user is on the search page
    When the user enters a 101 character string
    And the user clicks the search button
    Then an error message "Keyword too long (max 100 characters)" is displayed
    And no search is performed

  @regression @performance @search
  Scenario: Search completes within performance target
    Given the user is on the search page
    When the user searches for "inspiration"
    Then the loading indicator appears immediately
    And results display within 1 second
    And the page remains responsive during loading

  @smoke @accessibility
  Scenario: Search is accessible via keyboard
    Given the user is on the search page
    And the search input field is focused
    When the user types "wisdom" using keyboard
    And the user presses the Enter key
    Then the search executes successfully
    And results are displayed with proper focus management
```

---

### 2. Integration Test Development

**Methodology**: Page Object Model + AAA Pattern

#### Process:

**Step 1: Create Test Configuration**

```javascript
/**
 * Test Configuration
 * @file config/test-config.js
 */
const config = {
  // Application settings
  baseURL: process.env.BASE_URL || 'http://localhost:3000',
  appPath: process.env.APP_PATH || 'file:///path/to/app/index.html',
  
  // Timeouts
  defaultTimeout: 30000,
  apiTimeout: 10000,
  navigationTimeout: 30000,
  
  // Retry settings
  retries: 2,
  retryDelay: 1000,
  
  // Screenshot settings
  screenshotOnFailure: true,
  screenshotDir: './test-results/screenshots',
  
  // Output settings
  outputDir: './test-results',
  logLevel: 'info', // 'debug', 'info', 'warn', 'error'
  
  // Browser settings
  headless: process.env.HEADLESS === 'true',
  slowMo: parseInt(process.env.SLOW_MO) || 0,
  
  // Test data
  testData: {
    validKeywords: ['happiness', 'success', 'wisdom'],
    invalidInputs: ['', '   ', '@#$%'],
    longInput: 'a'.repeat(101)
  }
};

module.exports = config;
```

**Step 2: Implement Page Object Models**

```javascript
/**
 * Home Page Object Model
 * @file pages/HomePage.js
 */
class HomePage {
  constructor(page) {
    this.page = page;
    
    // Locators (use accessible selectors)
    this.searchInput = '#search-input';
    this.searchButton = '#search-btn';
    this.randomButton = '#random-btn';
    this.loadingIndicator = '#loading-indicator';
    this.errorMessage = '#error-message';
    this.quotesContainer = '#quotes-container';
    this.quoteCards = '.quote-card';
    this.copyButtons = '.copy-btn';
  }

  // Navigation
  async navigate(url) {
    await this.page.goto(url || config.baseURL);
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForSelector(this.searchInput, {
      state: 'visible',
      timeout: config.navigationTimeout
    });
  }

  // Actions
  async search(keyword) {
    await this.page.fill(this.searchInput, keyword);
    await this.page.click(this.searchButton);
  }

  async clickRandomQuote() {
    await this.page.click(this.randomButton);
  }

  async clearSearch() {
    await this.page.fill(this.searchInput, '');
  }

  // Waits
  async waitForResults(timeout = config.defaultTimeout) {
    await this.page.waitForSelector(this.quoteCards, {
      state: 'visible',
      timeout
    });
  }

  async waitForLoading() {
    await this.page.waitForSelector(this.loadingIndicator, {
      state: 'visible',
      timeout: 2000
    });
  }

  async waitForLoadingToFinish() {
    await this.page.waitForSelector(this.loadingIndicator, {
      state: 'hidden',
      timeout: config.apiTimeout
    });
  }

  // Assertions / Getters
  async getQuotes() {
    const cards = await this.page.locator(this.quoteCards).all();
    const quotes = [];
    
    for (const card of cards) {
      const text = await card.locator('.quote-text').textContent();
      const author = await card.locator('.quote-author').textContent();
      quotes.push({ text, author });
    }
    
    return quotes;
  }

  async getQuoteCount() {
    return await this.page.locator(this.quoteCards).count();
  }

  async getErrorMessage() {
    const errorElement = await this.page.locator(this.errorMessage);
    if (await errorElement.isVisible()) {
      return await errorElement.textContent();
    }
    return null;
  }

  async isLoading() {
    return await this.page.locator(this.loadingIndicator).isVisible();
  }

  async hasEmptyState() {
    return await this.page.locator('.empty-state').isVisible();
  }

  // Complex interactions
  async searchAndWaitForResults(keyword) {
    await this.search(keyword);
    await this.waitForLoadingToFinish();
    await this.waitForResults();
  }

  async copyQuote(index = 0) {
    const copyButtons = await this.page.locator(this.copyButtons).all();
    if (copyButtons.length > index) {
      await copyButtons[index].click();
      
      // Wait for "Copied!" confirmation
      await this.page.waitForTimeout(500);
      const buttonText = await copyButtons[index].textContent();
      return buttonText.includes('Copied');
    }
    return false;
  }

  // Screenshots
  async takeScreenshot(name) {
    await this.page.screenshot({
      path: `${config.screenshotDir}/${name}.png`,
      fullPage: true
    });
  }
}

module.exports = HomePage;
```

**Step 3: Create Test Utilities**

```javascript
/**
 * Test Utilities
 * @file utils/test-helpers.js
 */

class TestHelpers {
  /**
   * Assert that value is truthy
   */
  static assert(condition, message) {
    if (!condition) {
      throw new Error(`Assertion failed: ${message}`);
    }
  }

  /**
   * Assert equality
   */
  static assertEquals(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(
        `${message}\nExpected: ${expected}\nActual: ${actual}`
      );
    }
  }

  /**
   * Assert contains
   */
  static assertContains(text, substring, message) {
    if (!text.includes(substring)) {
      throw new Error(
        `${message}\nText "${text}" does not contain "${substring}"`
      );
    }
  }

  /**
   * Assert greater than
   */
  static assertGreaterThan(actual, threshold, message) {
    if (actual <= threshold) {
      throw new Error(
        `${message}\nExpected > ${threshold}, got ${actual}`
      );
    }
  }

  /**
   * Measure execution time
   */
  static async measureTime(asyncFunction) {
    const start = Date.now();
    await asyncFunction();
    return Date.now() - start;
  }

  /**
   * Retry with exponential backoff
   */
  static async retry(asyncFunction, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await asyncFunction();
      } catch (error) {
        if (i === maxRetries - 1) throw error;
        await this.sleep(Math.pow(2, i) * 1000);
      }
    }
  }

  /**
   * Sleep utility
   */
  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Generate test report entry
   */
  static createTestResult(testId, name, status, duration, details = {}) {
    return {
      testId,
      name,
      status, // 'PASS', 'FAIL', 'SKIP', 'BLOCKED'
      duration,
      timestamp: new Date().toISOString(),
      ...details
    };
  }
}

module.exports = TestHelpers;
```

**Step 4: Write Integration Tests**

```javascript
/**
 * Search Integration Tests
 * @file tests/search.test.js
 */

const HomePage = require('../pages/HomePage');
const TestHelpers = require('../utils/test-helpers');
const config = require('../config/test-config');

/**
 * Test Suite: Search Functionality
 */
class SearchTests {
  constructor(page) {
    this.page = page;
    this.homePage = new HomePage(page);
    this.results = [];
  }

  /**
   * TC-001: Search with valid keyword returns results
   */
  async testSearchHappyPath() {
    const testId = 'TC-001';
    const startTime = Date.now();
    
    try {
      // Arrange
      await this.homePage.navigate(config.appPath);
      await this.homePage.takeScreenshot(`${testId}-01-initial`);
      
      // Act
      await this.homePage.searchAndWaitForResults('happiness');
      await this.homePage.takeScreenshot(`${testId}-02-results`);
      
      // Assert
      const quoteCount = await this.homePage.getQuoteCount();
      TestHelpers.assertGreaterThan(
        quoteCount,
        0,
        'Should display at least 1 quote'
      );
      
      const quotes = await this.homePage.getQuotes();
      TestHelpers.assert(
        quotes.every(q => q.text && q.author),
        'All quotes should have text and author'
      );
      
      // Return result
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Search with valid keyword returns results',
        'PASS',
        duration,
        { quotesFound: quoteCount }
      );
      
    } catch (error) {
      await this.homePage.takeScreenshot(`${testId}-failure`);
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Search with valid keyword returns results',
        'FAIL',
        duration,
        { error: error.message }
      );
    }
  }

  /**
   * TC-002: Empty search shows validation error
   */
  async testEmptySearchValidation() {
    const testId = 'TC-002';
    const startTime = Date.now();
    
    try {
      // Arrange
      await this.homePage.navigate(config.appPath);
      
      // Act
      await this.homePage.search(''); // Empty search
      await TestHelpers.sleep(500); // Wait for error message
      await this.homePage.takeScreenshot(`${testId}-error-state`);
      
      // Assert
      const errorMessage = await this.homePage.getErrorMessage();
      TestHelpers.assertContains(
        errorMessage,
        'Please enter a keyword',
        'Should show validation error'
      );
      
      const quoteCount = await this.homePage.getQuoteCount();
      TestHelpers.assertEquals(
        quoteCount,
        0,
        'Should not display any quotes'
      );
      
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Empty search shows validation error',
        'PASS',
        duration
      );
      
    } catch (error) {
      await this.homePage.takeScreenshot(`${testId}-failure`);
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Empty search shows validation error',
        'FAIL',
        duration,
        { error: error.message }
      );
    }
  }

  /**
   * TC-003: Search performance within SLA
   */
  async testSearchPerformance() {
    const testId = 'TC-003';
    const startTime = Date.now();
    
    try {
      // Arrange
      await this.homePage.navigate(config.appPath);
      
      // Act & Measure
      const searchDuration = await TestHelpers.measureTime(async () => {
        await this.homePage.searchAndWaitForResults('success');
      });
      
      await this.homePage.takeScreenshot(`${testId}-results`);
      
      // Assert (should complete within 2 seconds)
      TestHelpers.assert(
        searchDuration < 2000,
        `Search should complete within 2s, took ${searchDuration}ms`
      );
      
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Search performance within SLA',
        'PASS',
        duration,
        { searchDuration: `${searchDuration}ms` }
      );
      
    } catch (error) {
      const duration = Date.now() - startTime;
      return TestHelpers.createTestResult(
        testId,
        'Search performance within SLA',
        'FAIL',
        duration,
        { error: error.message }
      );
    }
  }

  /**
   * Run all tests
   */
  async runAll() {
    console.log('Starting Search Integration Tests...\n');
    
    this.results = [
      await this.testSearchHappyPath(),
      await this.testEmptySearchValidation(),
      await this.testSearchPerformance()
    ];
    
    return this.results;
  }
}

module.exports = SearchTests;
```

**Step 5: Create Test Runner**

```javascript
/**
 * Test Runner
 * @file test-runner.js
 */

const SearchTests = require('./tests/search.test');
const config = require('./config/test-config');

class TestRunner {
  constructor(page) {
    this.page = page;
    this.allResults = [];
  }

  async run() {
    console.log('='.repeat(60));
    console.log('TEST EXECUTION STARTED');
    console.log('='.repeat(60));
    console.log(`Environment: ${config.baseURL}`);
    console.log(`Timestamp: ${new Date().toISOString()}\n`);
    
    // Run test suites
    const searchTests = new SearchTests(this.page);
    const searchResults = await searchTests.runAll();
    this.allResults.push(...searchResults);
    
    // Print summary
    this.printSummary();
    
    return this.allResults;
  }

  printSummary() {
    const passed = this.allResults.filter(r => r.status === 'PASS').length;
    const failed = this.allResults.filter(r => r.status === 'FAIL').length;
    const total = this.allResults.length;
    const passRate = ((passed / total) * 100).toFixed(1);
    
    console.log('\n' + '='.repeat(60));
    console.log('TEST EXECUTION SUMMARY');
    console.log('='.repeat(60));
    console.log(`Total Tests: ${total}`);
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`Pass Rate: ${passRate}%`);
    console.log('='.repeat(60));
    
    // Print individual results
    console.log('\nTest Results:');
    this.allResults.forEach(result => {
      const status = result.status === 'PASS' ? '✅' : '❌';
      console.log(`${status} ${result.testId}: ${result.name} (${result.duration}ms)`);
      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
    });
  }
}

module.exports = TestRunner;
```

---

### 3. Test Execution with Playwright MCP

**Methodology**: Browser Automation with Artifact Capture

#### Process:

**Step 1: Open Browser**
```javascript
// Use open_browser_page tool
const openResult = await open_browser_page({
  url: 'file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html',
  forceNew: false
});

const pageId = openResult.pageId;
```

**Step 2: Execute Test Code**
```javascript
// Use run_playwright_code tool
const testCode = `
async (page) => {
  // Import test modules (inline for Playwright MCP)
  ${HomePage.toString()}
  ${TestHelpers.toString()}
  ${TestRunner.toString()}
  
  // Execute tests
  const runner = new TestRunner(page);
  const results = await runner.run();
  
  return results;
}
`;

const execResult = await run_playwright_code({
  pageId,
  code: testCode,
  timeoutMs: 60000
});
```

**Step 3: Capture Artifacts**
- Take screenshots at key test steps
- Save page snapshots for debugging
- Capture console logs
- Record network requests (if available)

**Step 4: Handle Results**
```javascript
if (execResult.passed) {
  console.log('✅ All tests passed');
} else {
  console.log('❌ Some tests failed');
  // Generate detailed failure report
}
```

---

### 4. Test Report Generation

**Methodology**: Comprehensive Markdown Reports

#### Report Structure:

```markdown
# Test Execution Report

## Executive Summary
- Overall status: PASS/FAIL
- Pass rate: X%
- Execution time: Xms
- Critical failures: X

## Test Results Summary
| Test ID | Scenario | Status | Duration |
|---------|----------|--------|----------|
| TC-001  | ...      | PASS   | 2.3s     |

## Detailed Results
### TC-001: Test Name
**Status**: PASS
**Duration**: 2.3s

**Steps**:
1. ✅ Step 1
2. ✅ Step 2

**Screenshots**:
- [Initial](./screenshots/tc-001-01.png)
- [Results](./screenshots/tc-001-02.png)

## Requirements Coverage
| Requirement | Coverage | Status |
|-------------|----------|--------|
| FR-1        | 100%     | PASS   |

## Defects Found
### DEF-001: Issue Title
**Severity**: High
**Description**: ...

## Recommendations
1. Fix DEF-001
2. Add more edge case tests
```

---

## Invocation Examples

```
@verification_agent Generate manual test cases for QuoteGenie

@verification_agent Write integration tests for QuoteGenie

@verification_agent Execute tests for QuoteGenie at file:///c:/path/to/index.html

@verification_agent Generate test execution report
```

---

## Output Locations

```
Documents/test-cases/{project}/
├── manual-tests/*.feature
├── integration-tests/
├── test-results/test-execution-report.md
```

---

**Skill Complete**: Ready to generate test cases, write integration tests, execute with Playwright, and create comprehensive reports.
