/**
 * Test Utilities and Helpers
 * @file utils/test-helpers.js
 * @version 1.0.0
 * @date 2026-05-13
 */

class TestHelpers {
  /**
   * Assert that condition is truthy
   */
  static assert(condition, message) {
    if (!condition) {
      throw new Error(`❌ Assertion failed: ${message}`);
    }
  }

  /**
   * Assert equality
   */
  static assertEquals(actual, expected, message) {
    if (actual !== expected) {
      throw new Error(
        `❌ ${message}\n   Expected: ${expected}\n   Actual: ${actual}`
      );
    }
  }

  /**
   * Assert contains substring
   */
  static assertContains(text, substring, message) {
    if (!text || !text.includes(substring)) {
      throw new Error(
        `❌ ${message}\n   Text "${text}" does not contain "${substring}"`
      );
    }
  }

  /**
   * Assert greater than
   */
  static assertGreaterThan(actual, threshold, message) {
    if (actual <= threshold) {
      throw new Error(
        `❌ ${message}\n   Expected > ${threshold}, got ${actual}`
      );
    }
  }

  /**
   * Assert less than
   */
  static assertLessThan(actual, threshold, message) {
    if (actual >= threshold) {
      throw new Error(
        `❌ ${message}\n   Expected < ${threshold}, got ${actual}`
      );
    }
  }

  /**
   * Assert range
   */
  static assertInRange(actual, min, max, message) {
    if (actual < min || actual > max) {
      throw new Error(
        `❌ ${message}\n   Expected between ${min} and ${max}, got ${actual}`
      );
    }
  }

  /**
   * Assert not null/undefined
   */
  static assertNotNull(value, message) {
    if (value === null || value === undefined) {
      throw new Error(`❌ ${message}\n   Value is null or undefined`);
    }
  }

  /**
   * Measure execution time of async function
   */
  static async measureTime(asyncFunction) {
    const start = Date.now();
    await asyncFunction();
    return Date.now() - start;
  }

  /**
   * Sleep utility
   */
  static sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry with exponential backoff
   */
  static async retry(asyncFunction, maxRetries = 3, baseDelay = 1000) {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await asyncFunction();
      } catch (error) {
        if (i === maxRetries - 1) {
          throw error;
        }
        const delay = baseDelay * Math.pow(2, i);
        console.log(`Retry ${i + 1}/${maxRetries} after ${delay}ms...`);
        await this.sleep(delay);
      }
    }
  }

  /**
   * Create test result object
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

  /**
   * Format duration for display
   */
  static formatDuration(ms) {
    if (ms < 1000) {
      return `${ms}ms`;
    }
    return `${(ms / 1000).toFixed(2)}s`;
  }

  /**
   * Generate random string
   */
  static randomString(length) {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Log test step
   */
  static logStep(step, status = 'info') {
    const icons = {
      info: 'ℹ️',
      success: '✅',
      error: '❌',
      warning: '⚠️'
    };
    const icon = icons[status] || icons.info;
    console.log(`${icon} ${step}`);
  }

  /**
   * Log test start
   */
  static logTestStart(testId, name) {
    console.log('\n' + '='.repeat(80));
    console.log(`🧪 TEST: ${testId} - ${name}`);
    console.log('='.repeat(80));
  }

  /**
   * Log test result
   */
  static logTestResult(result) {
    const statusIcon = result.status === 'PASS' ? '✅' : '❌';
    console.log('\n' + '-'.repeat(80));
    console.log(`${statusIcon} Result: ${result.status}`);
    console.log(`⏱️  Duration: ${this.formatDuration(result.duration)}`);
    if (result.error) {
      console.log(`❌ Error: ${result.error}`);
    }
    if (result.screenshot) {
      console.log(`📸 Screenshot: ${result.screenshot}`);
    }
    console.log('-'.repeat(80));
  }

  /**
   * Validate clipboard content (requires browser context)
   */
  static async validateClipboard(page, expectedText) {
    try {
      const clipboardText = await page.evaluate(() => {
        return navigator.clipboard.readText();
      });
      return clipboardText === expectedText;
    } catch (error) {
      console.warn('Clipboard validation not available:', error.message);
      return null;
    }
  }

  /**
   * Check if element is visible
   */
  static async isElementVisible(page, selector, timeout = 1000) {
    try {
      await page.waitForSelector(selector, {
        state: 'visible',
        timeout
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Get element count
   */
  static async getElementCount(page, selector) {
    return await page.locator(selector).count();
  }

  /**
   * Wait for condition
   */
  static async waitForCondition(conditionFn, timeout = 5000, interval = 100) {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      if (await conditionFn()) {
        return true;
      }
      await this.sleep(interval);
    }
    return false;
  }

  /**
   * Create summary statistics
   */
  static createSummary(results) {
    const total = results.length;
    const passed = results.filter(r => r.status === 'PASS').length;
    const failed = results.filter(r => r.status === 'FAIL').length;
    const skipped = results.filter(r => r.status === 'SKIP').length;
    const blocked = results.filter(r => r.status === 'BLOCKED').length;
    
    const passRate = total > 0 ? ((passed / total) * 100).toFixed(1) : 0;
    const totalDuration = results.reduce((sum, r) => sum + r.duration, 0);
    
    return {
      total,
      passed,
      failed,
      skipped,
      blocked,
      passRate: `${passRate}%`,
      totalDuration: this.formatDuration(totalDuration)
    };
  }

  /**
   * Print summary table
   */
  static printSummary(results) {
    const summary = this.createSummary(results);
    
    console.log('\n' + '='.repeat(80));
    console.log('📊 TEST EXECUTION SUMMARY');
    console.log('='.repeat(80));
    console.log(`Total Tests:     ${summary.total}`);
    console.log(`✅ Passed:       ${summary.passed}`);
    console.log(`❌ Failed:       ${summary.failed}`);
    console.log(`⏭️  Skipped:      ${summary.skipped}`);
    console.log(`🚫 Blocked:      ${summary.blocked}`);
    console.log(`📈 Pass Rate:    ${summary.passRate}`);
    console.log(`⏱️  Total Time:   ${summary.totalDuration}`);
    console.log('='.repeat(80));
  }

  /**
   * Print individual results
   */
  static printResults(results) {
    console.log('\n📋 Individual Test Results:');
    console.log('-'.repeat(80));
    
    results.forEach((result, index) => {
      const statusIcon = {
        'PASS': '✅',
        'FAIL': '❌',
        'SKIP': '⏭️',
        'BLOCKED': '🚫'
      }[result.status] || '❓';
      
      console.log(`${index + 1}. ${statusIcon} ${result.testId}: ${result.name}`);
      console.log(`   Duration: ${this.formatDuration(result.duration)} | Status: ${result.status}`);
      
      if (result.error) {
        console.log(`   Error: ${result.error}`);
      }
      
      if (result.screenshot) {
        console.log(`   Screenshot: ${result.screenshot}`);
      }
    });
    
    console.log('-'.repeat(80));
  }
}

// Export for use in tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = TestHelpers;
}
