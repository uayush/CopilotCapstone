/**
 * Home Page Object Model for QuoteGenie
 * @file pages/HomePage.js
 * @version 1.0.0
 * @date 2026-05-13
 */

class HomePage {
  constructor(page, config) {
    this.page = page;
    this.config = config;
    
    // Selectors from config
    this.searchInput = config.selectors.searchInput;
    this.searchButton = config.selectors.searchButton;
    this.randomButton = config.selectors.randomButton;
    this.loadingIndicator = config.selectors.loadingIndicator;
    this.errorMessage = config.selectors.errorMessage;
    this.errorText = config.selectors.errorText;
    this.errorClose = config.selectors.errorClose;
    this.quotesContainer = config.selectors.quotesContainer;
    this.quoteCard = config.selectors.quoteCard;
    this.quoteText = config.selectors.quoteText;
    this.quoteAuthor = config.selectors.quoteAuthor;
    this.copyButton = config.selectors.copyButton;
    this.emptyState = config.selectors.emptyState;
    this.toast = config.selectors.toast;
  }

  // =======================
  // Navigation Methods
  // =======================

  async navigate() {
    await this.page.goto(this.config.appPath, {
      waitUntil: 'domcontentloaded',
      timeout: this.config.navigationTimeout
    });
    await this.waitForPageLoad();
  }

  async waitForPageLoad() {
    await this.page.waitForSelector(this.searchInput, {
      state: 'visible',
      timeout: this.config.defaultTimeout
    });
  }

  async reload() {
    await this.page.reload({
      waitUntil: 'domcontentloaded'
    });
    await this.waitForPageLoad();
  }

  // =======================
  // Action Methods
  // =======================

  async typeInSearch(text) {
    await this.page.fill(this.searchInput, text);
  }

  async clearSearch() {
    await this.page.fill(this.searchInput, '');
  }

  async clickSearchButton() {
    await this.page.click(this.searchButton);
  }

  async clickRandomButton() {
    await this.page.click(this.randomButton);
  }

  async search(keyword) {
    await this.typeInSearch(keyword);
    await this.clickSearchButton();
  }

  async searchAndWaitForResults(keyword) {
    await this.search(keyword);
    await this.waitForLoadingToFinish();
    
    // Wait for either results or empty state
    await Promise.race([
      this.page.waitForSelector(this.quoteCard, { timeout: this.config.shortTimeout }),
      this.page.waitForSelector(this.emptyState, { timeout: this.config.shortTimeout })
    ]).catch(() => {
      // If neither appears, that's okay - might be an error state
    });
  }

  async pressEnterInSearch() {
    await this.page.press(this.searchInput, 'Enter');
  }

  async closeError() {
    await this.page.click(this.errorClose);
  }

  // =======================
  // Wait Methods
  // =======================

  async waitForLoading() {
    try {
      await this.page.waitForSelector(this.loadingIndicator, {
        state: 'visible',
        timeout: 1000
      });
    } catch (e) {
      // Loading might be too fast to catch
    }
  }

  async waitForLoadingToFinish() {
    try {
      await this.page.waitForSelector(this.loadingIndicator, {
        state: 'hidden',
        timeout: this.config.apiWaitTimeout
      });
    } catch (e) {
      // Loading indicator might have already disappeared
    }
  }

  async waitForResults(timeout = this.config.apiWaitTimeout) {
    await this.page.waitForSelector(this.quoteCard, {
      state: 'visible',
      timeout
    });
  }

  async waitForError(timeout = this.config.shortTimeout) {
    await this.page.waitForSelector(this.errorMessage, {
      state: 'visible',
      timeout
    });
  }

  async waitForToast(timeout = this.config.shortTimeout) {
    await this.page.waitForSelector(this.toast, {
      state: 'visible',
      timeout
    });
  }

  // =======================
  // Getter Methods
  // =======================

  async getQuotes() {
    const cards = await this.page.locator(this.quoteCard).all();
    const quotes = [];
    
    for (const card of cards) {
      const text = await card.locator(this.quoteText).textContent();
      const author = await card.locator(this.quoteAuthor).textContent();
      quotes.push({
        text: text.trim(),
        author: author.replace('—', '').trim()
      });
    }
    
    return quotes;
  }

  async getQuoteCount() {
    return await this.page.locator(this.quoteCard).count();
  }

  async getErrorMessage() {
    const errorElement = await this.page.locator(this.errorMessage);
    const isVisible = await errorElement.isVisible();
    
    if (isVisible) {
      const text = await this.page.locator(this.errorText).textContent();
      return text.trim();
    }
    return null;
  }

  async isLoadingVisible() {
    try {
      return await this.page.locator(this.loadingIndicator).isVisible();
    } catch (e) {
      return false;
    }
  }

  async isErrorVisible() {
    try {
      return await this.page.locator(this.errorMessage).isVisible();
    } catch (e) {
      return false;
    }
  }

  async hasEmptyState() {
    try {
      return await this.page.locator(this.emptyState).isVisible();
    } catch (e) {
      return false;
    }
  }

  async getSearchInputValue() {
    return await this.page.inputValue(this.searchInput);
  }

  async isToastVisible() {
    try {
      return await this.page.locator(this.toast).isVisible();
    } catch (e) {
      return false;
    }
  }

  async getToastText() {
    const toast = await this.page.locator(this.toast);
    if (await toast.isVisible()) {
      return await toast.textContent();
    }
    return null;
  }

  // =======================
  // Copy Button Methods
  // =======================

  async getCopyButtons() {
    return await this.page.locator(this.copyButton).all();
  }

  async clickCopyButton(index = 0) {
    const buttons = await this.getCopyButtons();
    if (buttons.length > index) {
      await buttons[index].click();
      return true;
    }
    return false;
  }

  async getCopyButtonText(index = 0) {
    const buttons = await this.getCopyButtons();
    if (buttons.length > index) {
      return await buttons[index].textContent();
    }
    return null;
  }

  async waitForCopyConfirmation(index = 0) {
    const buttons = await this.getCopyButtons();
    if (buttons.length > index) {
      // Wait for button text to change to "Copied!"
      await this.page.waitForFunction(
        (btn) => btn.textContent.includes('Copied'),
        buttons[index],
        { timeout: 2000 }
      );
      return true;
    }
    return false;
  }

  // =======================
  // Screenshot Methods
  // =======================

  async takeScreenshot(name) {
    const timestamp = Date.now();
    const filename = `${this.config.screenshotDir}/${name}-${timestamp}.png`;
    
    await this.page.screenshot({
      path: filename,
      fullPage: this.config.fullPageScreenshot
    });
    
    return filename;
  }

  async takeElementScreenshot(selector, name) {
    const timestamp = Date.now();
    const filename = `${this.config.screenshotDir}/${name}-${timestamp}.png`;
    
    await this.page.locator(selector).screenshot({
      path: filename
    });
    
    return filename;
  }

  // =======================
  // Validation Methods
  // =======================

  async isSearchButtonVisible() {
    return await this.page.locator(this.searchButton).isVisible();
  }

  async isRandomButtonVisible() {
    return await this.page.locator(this.randomButton).isVisible();
  }

  async isSearchInputFocused() {
    return await this.page.locator(this.searchInput).evaluate(el => el === document.activeElement);
  }

  // =======================
  // Accessibility Methods
  // =======================

  async getAriaLabel(selector) {
    return await this.page.locator(selector).getAttribute('aria-label');
  }

  async getRole(selector) {
    return await this.page.locator(selector).getAttribute('role');
  }

  // =======================
  // Performance Methods
  // =======================

  async measureSearchTime(keyword) {
    const startTime = Date.now();
    await this.searchAndWaitForResults(keyword);
    return Date.now() - startTime;
  }

  async measureRandomQuoteTime() {
    const startTime = Date.now();
    await this.clickRandomButton();
    await this.waitForLoadingToFinish();
    await this.waitForResults();
    return Date.now() - startTime;
  }
}

// Export for use in tests
if (typeof module !== 'undefined' && module.exports) {
  module.exports = HomePage;
}
