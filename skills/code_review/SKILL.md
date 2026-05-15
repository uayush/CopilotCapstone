---
name: code_review
description: |
  Comprehensive methodology for conducting structured code reviews. Provides systematic approach
  to evaluating code quality across correctness, security, error handling, test coverage, code
  clarity, DRY principle, and dependency safety. Ensures consistent, thorough reviews.
version: 1.0.0
author: SDLC Automation Team
created: 2026-05-13
type: skill
category: quality-assurance
inputs:
  - Source code files to review
  - requirements.md (for correctness criteria)
  - architecture.md (for design compliance)
outputs:
  - code-review-report.md (detailed findings)
  - Approval status (APPROVED / CHANGES_REQUESTED / REJECTED)
related_skills:
  - code_implementation (what we're reviewing)
  - design_review (architecture review)
tags:
  - code-review
  - quality
  - security
  - testing
---

# Code Review Skill

**Purpose**: Conduct systematic, thorough code reviews that identify issues, ensure quality, and provide actionable feedback.

**When to Use**: Before creating Pull Requests, after feature implementation, or when quality assurance is needed.

**Outcome**: Comprehensive code review report with severity-prioritized findings and clear approval status.

---

## Methodology: 7-Dimension Code Review Process

### Overview

This skill provides a structured approach to code review based on seven critical dimensions:

1. **Correctness** - Does it work as specified?
2. **Security** - Is it safe from vulnerabilities?
3. **Error Handling** - Does it fail gracefully?
4. **Test Coverage** - Is it properly tested?
5. **Code Clarity** - Is it readable and maintainable?
6. **DRY Principle** - Is code duplication minimized?
7. **Dependency Safety** - Are dependencies secure and maintained?

Each dimension has specific review points, severity mapping, and actionable feedback templates.

---

## Step 1: Preparation Phase 📋

**Objective**: Gather context and understand what to review.

**Actions**:

### 1.1 Identify Review Scope
```bash
# List all files in the implementation
ls -R [project-path]

# Count lines of code
find [project-path] -name '*.js' -o -name '*.html' -o -name '*.css' | xargs wc -l
```

### 1.2 Read Requirements
- Open `requirements.md`
- List all functional requirements (FR-1, FR-2, etc.)
- Note acceptance criteria for each
- Identify critical features

### 1.3 Read Architecture
- Open `architecture.md`
- Understand component structure
- Note architectural patterns and ADRs
- Identify design constraints

### 1.4 Read Implementation Plan
- Open `impl-plan.md`
- Verify which tasks were implemented
- Check acceptance criteria for each task
- Note any deviations from plan

### 1.5 Create Review Checklist
```markdown
Review Scope: [Project Name]
Files to Review:
- [ ] index.html
- [ ] css/styles.css
- [ ] js/app.js
- [ ] js/api-service.js
- [ ] [... other files]

Functional Requirements to Verify:
- [ ] FR-1: [Description]
- [ ] FR-2: [Description]
- [ ] [... other FRs]

Components to Review:
- [ ] Component 1: [Name]
- [ ] Component 2: [Name]
- [ ] [... other components]
```

**Output**: Complete understanding of what needs to be reviewed.

**Validation**:
- ✅ All requirements documented
- ✅ All files identified
- ✅ Architecture understood
- ✅ Ready to start review

---

## Step 2: Correctness Review ✓

**Objective**: Verify code behaves exactly as specified in requirements.

**Review Process**:

### 2.1 Functional Requirements Verification

For EACH functional requirement (FR-X):

1. **Locate implementation**:
   - Find code that implements this requirement
   - Note file and line numbers

2. **Read the code**:
   - Understand the logic
   - Trace execution path
   - Identify edge cases

3. **Compare to specification**:
   - Does behavior match requirement?
   - Are all acceptance criteria met?
   - Are there any deviations?

4. **Test manually** (if possible):
   - Try the feature
   - Verify expected behavior
   - Try edge cases

**Example Review**:
```markdown
FR-1: Keyword Search

Requirement: User can search for quotes by entering a keyword

Implementation: js/app.js:45-78, js/api-service.js:12-45

✅ PASS: Search functionality works correctly
- Input field present ✓
- Search button triggers API call ✓
- Results display correctly ✓
- Empty keyword validation ✓
- Error handling present ✓

Acceptance Criteria:
- [x] User can enter keyword in input field
- [x] Clicking search fetches quotes from API
- [x] Results display in quote cards
- [x] Empty search shows error message
- [x] Loading indicator shows during fetch

Issues: None
```

### 2.2 Component Behavior Verification

For EACH component in architecture:

1. **Check component structure**:
   - File exists and named correctly
   - Functions/methods match specification
   - Interfaces/contracts followed

2. **Verify data flow**:
   - Data passed correctly between components
   - State management works as designed
   - Event handling matches architecture

3. **Check integration**:
   - Components work together correctly
   - No broken connections
   - Data transforms correctly

**Finding Template**:
```markdown
**Finding: CORR-001** - Incorrect API Response Handling
- **Severity**: High
- **Category**: Correctness
- **Location**: api-service.js:45
- **Issue**: Code expects `data.results` but API returns `data.quotes`
- **Impact**: Search always returns empty array
- **Recommendation**: Change line 45 from:
  ```javascript
  return data.results || [];
  ```
  To:
  ```javascript
  return data.quotes || [];
  ```
- **Test Case**: Search for "happiness" → should return quotes, currently returns empty
```

**Severity Mapping**:
- Feature doesn't work at all → **Critical**
- Feature works but incorrectly → **High**
- Edge case bug → **Medium**
- Minor deviation from spec → **Low**

**Output**: List of all correctness issues with severity and recommendations.

---

## Step 3: Security Review 🔒

**Objective**: Identify security vulnerabilities and ensure safe coding practices.

**Review Process**:

### 3.1 Secret Detection

**Search Patterns**:
```bash
# Search for potential secrets
grep -r "api[_-]?key\|password\|secret\|token" [project-path] --include="*.js"
grep -r "sk-\|pk-\|Bearer\|Authorization" [project-path] --include="*.js"
```

**Check**:
- [ ] No hardcoded API keys in source
- [ ] No passwords in code
- [ ] No tokens in configuration files
- [ ] .env files in .gitignore
- [ ] Environment variables used for secrets

**Finding Template**:
```markdown
**Finding: SEC-001** - Hardcoded API Token
- **Severity**: Critical
- **Category**: Security
- **Location**: config.js:3
- **Issue**: API token hardcoded: `const TOKEN = "sk-live-abc123..."`
- **Impact**: Token exposed to anyone with source code access. Could be used to make unauthorized API calls.
- **Recommendation**:
  1. Move token to environment variable
  2. Add .env to .gitignore
  3. Use process.env.API_TOKEN
  4. Rotate the compromised token immediately
  5. Add .env.example as template
```

### 3.2 Input Validation

**Check all input points**:
- Search inputs
- Form fields
- URL parameters
- File uploads
- API request bodies

**For each input**:
```javascript
// ❌ BAD: No validation
function search(keyword) {
    fetch(`/api?q=${keyword}`); // Vulnerable!
}

// ✅ GOOD: Validated and sanitized
function search(keyword) {
    if (!keyword || typeof keyword !== 'string') {
        throw new Error('Invalid keyword');
    }
    if (keyword.length > 100) {
        throw new Error('Keyword too long');
    }
    const sanitized = encodeURIComponent(keyword.trim());
    fetch(`/api?q=${sanitized}`);
}
```

**Finding Template**:
```markdown
**Finding: SEC-002** - Missing Input Validation
- **Severity**: High
- **Category**: Security
- **Location**: search.js:12
- **Issue**: User input passed to API without validation
- **Impact**: Could cause injection attacks, API errors, or crashes
- **Recommendation**: Add validation:
  ```javascript
  function validateSearchInput(input) {
      const trimmed = input.trim();
      if (!trimmed) {
          return { valid: false, error: 'Please enter a keyword' };
      }
      if (trimmed.length > 100) {
          return { valid: false, error: 'Keyword too long' };
      }
      return { valid: true, error: null };
  }
  ```
```

### 3.3 XSS Prevention

**Check for XSS vulnerabilities**:

1. **innerHTML usage**:
```bash
grep -r "innerHTML\s*=" [project-path] --include="*.js"
```

2. **For each innerHTML occurrence**:
   - Is the content user-generated? → **High risk**
   - Is it sanitized first? → Check for escapeHtml()
   - Could textContent be used instead? → Recommend

**XSS Vulnerability Examples**:
```javascript
// ❌ VULNERABLE
card.innerHTML = `<p>${quote.content}</p>`; // XSS if quote contains <script>

// ✅ SAFE Option 1: textContent
const p = document.createElement('p');
p.textContent = quote.content; // Automatically escaped
card.appendChild(p);

// ✅ SAFE Option 2: escapeHtml
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
card.innerHTML = `<p>${escapeHtml(quote.content)}</p>`;
```

**Finding Template**:
```markdown
**Finding: SEC-003** - XSS Vulnerability
- **Severity**: Critical
- **Category**: Security
- **Location**: quote-renderer.js:25
- **Issue**: User content rendered via innerHTML without sanitization
- **Impact**: Malicious quotes could execute arbitrary JavaScript
- **Recommendation**: Use textContent or escapeHtml() [see code example above]
```

### 3.4 Content Security Policy

**Check for CSP**:
```html
<!-- Look for CSP in HTML head -->
<meta http-equiv="Content-Security-Policy" content="...">
```

**CSP Checklist**:
- [ ] CSP meta tag or header present
- [ ] `default-src` is restrictive ('self' or specific)
- [ ] No `unsafe-eval` (unless absolutely necessary)
- [ ] Minimize `unsafe-inline` (prefer nonces)
- [ ] `connect-src` lists only necessary APIs
- [ ] `script-src` doesn't allow arbitrary sources

**Finding Template**:
```markdown
**Finding: SEC-004** - Missing Content Security Policy
- **Severity**: Medium
- **Category**: Security
- **Location**: index.html
- **Issue**: No CSP configured
- **Impact**: XSS attacks easier to execute
- **Recommendation**: Add CSP meta tag:
  ```html
  <meta http-equiv="Content-Security-Policy" content="
      default-src 'self';
      script-src 'self';
      connect-src 'self' https://api.quotable.io;
  ">
  ```
```

### 3.5 Sensitive Data Logging

**Search for console.log**:
```bash
grep -r "console\.log" [project-path] --include="*.js"
```

**For each log statement**:
- What data is being logged?
- Does it contain passwords, tokens, PII?
- Is this production code?

**Finding Template**:
```markdown
**Finding: SEC-005** - Sensitive Data in Logs
- **Severity**: Medium
- **Category**: Security
- **Location**: auth.js:42
- **Issue**: `console.log('User data:', userData)` logs potentially sensitive info
- **Impact**: Sensitive data visible in browser console
- **Recommendation**: Remove or sanitize:
  ```javascript
  console.log('User logged in:', { id: userData.id }); // Only log non-sensitive fields
  ```
```

**Security Review Output**: List of all security findings with severity and remediation steps.

---

## Step 4: Error Handling Review ⚠️

**Objective**: Ensure graceful failure in all error scenarios.

**Review Process**:

### 4.1 API Error Handling

**Find all API calls**:
```bash
grep -r "fetch\|axios\|http\.get" [project-path] --include="*.js"
```

**For EACH API call, verify**:

1. **Try-catch present**:
```javascript
// ❌ BAD: No error handling
async function getQuotes() {
    const response = await fetch(url); // Crashes on network error
    return response.json();
}

// ✅ GOOD: Comprehensive error handling
async function getQuotes() {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch quotes:', error);
        throw new Error('Unable to fetch quotes. Please try again.');
    }
}
```

2. **HTTP Status Codes Handled**:
   - [ ] 404 Not Found → User-friendly message
   - [ ] 429 Too Many Requests → "Please wait" message
   - [ ] 500+ Server Error → "Service unavailable" message
   - [ ] Network error → "Check connection" message
   - [ ] Timeout → "Request timed out" message

3. **User-Facing Error Messages**:
   - [ ] Clear and actionable (not just "Error")
   - [ ] No technical jargon
   - [ ] Tell user what happened
   - [ ] Tell user what to do

**Finding Template**:
```markdown
**Finding: ERR-001** - Missing API Error Handling
- **Severity**: High
- **Category**: Error Handling
- **Location**: api-service.js:25-30
- **Issue**: API call not wrapped in try-catch
- **Impact**: App crashes on network errors
- **Recommendation**: Add error handling:
  ```javascript
  async function searchQuotes(keyword) {
      try {
          const response = await fetch(url);
          if (!response.ok) {
              if (response.status === 404) throw new Error('No quotes found');
              if (response.status === 429) throw new Error('Too many requests');
              throw new Error(`HTTP ${response.status}`);
          }
          return await response.json();
      } catch (error) {
          console.error('Search failed:', error);
          throw new Error('Unable to search quotes. Please try again.');
      }
  }
  ```
```

### 4.2 Null/Undefined Checks

**Search for data access**:
```bash
# Find array access, object property access
grep -r "\[.*\]\|\\..*" [project-path] --include="*.js"
```

**Check for defensive coding**:
```javascript
// ❌ BAD: Assumes data exists
function displayQuote(quote) {
    title.textContent = quote.content; // Crashes if quote is null
}

// ✅ GOOD: Checks existence
function displayQuote(quote) {
    if (!quote || !quote.content) {
        console.error('Invalid quote data');
        return;
    }
    title.textContent = quote.content;
}

// ✅ BETTER: Optional chaining
function displayQuote(quote) {
    title.textContent = quote?.content || 'No quote available';
}
```

**Finding Template**:
```markdown
**Finding: ERR-002** - Missing Null Check
- **Severity**: Medium
- **Category**: Error Handling
- **Location**: quote-renderer.js:45
- **Issue**: No null check before accessing `quote.content`
- **Impact**: App crashes if API returns invalid data
- **Recommendation**: Add defensive check:
  ```javascript
  if (!quote || !quote.content) {
      console.error('Invalid quote data:', quote);
      return null;
  }
  ```
```

### 4.3 Empty Array/Object Handling

**Check empty state handling**:
```javascript
// ❌ BAD: No empty check
function renderQuotes(quotes) {
    quotes.forEach(q => renderCard(q)); // Nothing renders if empty
}

// ✅ GOOD: Empty state
function renderQuotes(quotes) {
    if (!quotes || quotes.length === 0) {
        showEmptyState('No quotes found');
        return;
    }
    quotes.forEach(q => renderCard(q));
}
```

### 4.4 Graceful Degradation

**Verify app continues to work**:
- [ ] Error doesn't crash entire app
- [ ] User can retry failed actions
- [ ] Error message displayed clearly
- [ ] App state remains consistent

**Finding Template**:
```markdown
**Finding: ERR-003** - App Crashes on Error
- **Severity**: High
- **Category**: Error Handling
- **Location**: app.js:67
- **Issue**: Unhandled promise rejection crashes app
- **Impact**: User loses all state and must refresh page
- **Recommendation**: Add global error handler:
  ```javascript
  window.addEventListener('unhandledrejection', (event) => {
      console.error('Unhandled error:', event.reason);
      showError('Something went wrong. Please try again.');
      event.preventDefault();
  });
  ```
```

**Error Handling Review Output**: List of error handling gaps with severity and recommendations.

---

## Step 5: Test Coverage Review 🧪

**Objective**: Ensure adequate testing of features and edge cases.

**Review Process**:

### 5.1 Check for Test Files

**Search for test files**:
```bash
# Look for test files
find [project-path] -name "*.test.js" -o -name "*.spec.js"

# Look for test folders
ls [project-path]/__tests__/
ls [project-path]/test/
```

### 5.2 If Automated Tests Exist

**Review test coverage**:
```javascript
// Good test structure
describe('searchQuotes', () => {
    it('should return quotes for valid keyword', async () => {
        // Happy path
    });
    
    it('should throw error for empty keyword', async () => {
        // Edge case: empty
    });
    
    it('should throw error for invalid keyword type', async () => {
        // Edge case: wrong type
    });
    
    it('should handle API failure gracefully', async () => {
        // Error scenario
    });
    
    it('should retry on network error', async () => {
        // Retry logic
    });
});
```

**Test Coverage Checklist**:
- [ ] Happy path tested for each feature
- [ ] Edge cases tested (empty, null, undefined)
- [ ] Error scenarios tested (API failure, network error)
- [ ] Boundary conditions tested (min/max values)
- [ ] Integration tested (components work together)

### 5.3 If No Automated Tests

**Look for manual testing documentation**:
- TESTING.md file
- Test checklist in README
- Test plan in documentation

**Verify manual test coverage**:
- [ ] All features listed
- [ ] Test steps clear
- [ ] Expected results documented
- [ ] Edge cases included

**Finding Template**:
```markdown
**Finding: TEST-001** - Missing Edge Case Tests
- **Severity**: Medium
- **Category**: Test Coverage
- **Location**: api-service.test.js
- **Issue**: No test for empty keyword scenario
- **Impact**: Edge case bugs may go undetected
- **Recommendation**: Add test:
  ```javascript
  it('should throw error for empty keyword', async () => {
      await expect(searchQuotes('')).rejects.toThrow('Invalid keyword');
  });
  ```
```

### 5.4 Cross-Reference with Acceptance Criteria

**For each task in impl-plan.md**:
1. Find acceptance criteria
2. Verify test exists for each criterion
3. Run/review test to confirm it passes

**Example**:
```markdown
Task: IMPL-008 - Implement API Service

Acceptance Criteria:
- [x] searchQuotes(keyword) function implemented → TEST PASS
- [x] getRandomQuote() function implemented → TEST PASS
- [x] Error handling for 404 → TEST MISSING ⚠️
- [x] Error handling for 429 → TEST MISSING ⚠️
- [x] Timeout handling (10 seconds) → TEST PASS

Issues:
- Missing tests for HTTP error codes
- Recommend adding tests for 404 and 429 scenarios
```

**Test Coverage Review Output**: Test coverage percentage, missing tests, edge case gaps.

---

## Step 6: Code Clarity Review 📖

**Objective**: Ensure code is readable, maintainable, and self-documenting.

**Review Process**:

### 6.1 Naming Review

**Check function names**:
```javascript
// ❌ BAD: Unclear names
function sq(k) { } // What does sq mean?
function processData(d) { } // Too generic
function doStuff() { } // Meaningless

// ✅ GOOD: Clear, descriptive names
function searchQuotes(keyword) { } // Clear purpose
function validateSearchInput(input) { } // Self-explanatory
function renderQuoteCard(quote) { } // Describes action
```

**Check variable names**:
```javascript
// ❌ BAD: Single letters, abbreviations
let k = 'happiness';
let qr = [];
let tmp = null;

// ✅ GOOD: Full words, descriptive
let keyword = 'happiness';
let quotes = [];
let previousState = null;
```

**Naming Conventions Checklist**:
- [ ] Functions: camelCase, verb-based (`searchQuotes`, `validateInput`)
- [ ] Variables: camelCase, noun-based (`keyword`, `quotes`)
- [ ] Constants: UPPER_SNAKE_CASE (`API_BASE_URL`, `REQUEST_TIMEOUT`)
- [ ] Classes: PascalCase (`QuoteRenderer`, `ApiService`)
- [ ] Booleans: is/has/can prefix (`isLoading`, `hasError`, `canSubmit`)

**Finding Template**:
```markdown
**Finding: CLARITY-001** - Unclear Function Names
- **Severity**: Medium
- **Category**: Code Clarity
- **Location**: utils.js:12
- **Issue**: Function named `proc()` - unclear purpose
- **Impact**: Difficult to understand code without reading implementation
- **Recommendation**: Rename to descriptive name:
  ```javascript
  // Before
  function proc(d) { return d.map(x => x.val); }
  
  // After
  function extractValues(data) { return data.map(item => item.value); }
  ```
```

### 6.2 Function Complexity Review

**Check function length**:
```bash
# Count lines per function (manual or tool)
# Flag functions > 50 lines
```

**Complexity Indicators**:
- Function > 50 lines → **Suggest splitting**
- Nesting > 3 levels → **Suggest refactoring**
- Multiple responsibilities → **Suggest separation**

**Example**:
```javascript
// ❌ BAD: Too complex, multiple responsibilities
function handleSearchSubmit() {
    // 100+ lines of code
    // Validation
    // API call
    // Error handling
    // Rendering
    // State management
}

// ✅ GOOD: Single responsibility, clear
function handleSearchSubmit() {
    const keyword = getSearchKeyword();
    if (!validateKeyword(keyword)) {
        showValidationError();
        return;
    }
    performSearch(keyword);
}
```

**Finding Template**:
```markdown
**Finding: CLARITY-002** - Overly Complex Function
- **Severity**: Medium
- **Category**: Code Clarity
- **Location**: app.js:45-145
- **Issue**: Function `handleSearch()` is 100 lines with 5 levels of nesting
- **Impact**: Hard to understand, test, and maintain
- **Recommendation**: Split into smaller functions:
  ```javascript
  async function handleSearch() {
      const keyword = getSearchKeyword();
      const validation = validateSearchInput(keyword);
      if (!validation.valid) {
          showError(validation.error);
          return;
      }
      await performSearch(keyword);
  }
  
  async function performSearch(keyword) {
      try {
          showLoading();
          const quotes = await searchQuotes(keyword);
          renderResults(quotes);
      } catch (error) {
          handleSearchError(error);
      } finally {
          hideLoading();
      }
  }
  ```
```

### 6.3 Documentation Review

**Check JSDoc comments**:
```javascript
// ✅ GOOD: Complete JSDoc
/**
 * Search for quotes by keyword
 * @param {string} keyword - The search term
 * @param {number} [limit=10] - Maximum results
 * @returns {Promise<Array>} Array of quote objects
 * @throws {Error} If keyword is invalid or API fails
 * @example
 * const quotes = await searchQuotes('happiness');
 */
async function searchQuotes(keyword, limit = 10) { }
```

**Documentation Checklist**:
- [ ] All public functions have JSDoc
- [ ] Parameters documented with types
- [ ] Return values documented
- [ ] Exceptions documented
- [ ] Examples provided for complex functions
- [ ] Complex logic has explanatory comments

**Finding Template**:
```markdown
**Finding: CLARITY-003** - Missing Documentation
- **Severity**: Low
- **Category**: Code Clarity
- **Location**: quote-renderer.js
- **Issue**: No JSDoc comments on public functions
- **Impact**: Hard for other developers to understand API
- **Recommendation**: Add JSDoc:
  ```javascript
  /**
   * Render array of quotes to DOM
   * @param {Array<Object>} quotes - Array of quote objects
   * @returns {void} Updates DOM directly
   */
  function renderQuoteList(quotes) { }
  ```
```

### 6.4 Code Style Consistency

**Check consistency**:
- [ ] Indentation consistent (2 or 4 spaces)
- [ ] Quote style consistent (' vs ")
- [ ] Semicolons consistent (always or never)
- [ ] Brace style consistent (same line vs new line)
- [ ] Naming conventions followed throughout

**Finding Template**:
```markdown
**Finding: CLARITY-004** - Inconsistent Code Style
- **Severity**: Low
- **Category**: Code Clarity
- **Location**: Multiple files
- **Issue**: Mix of single and double quotes, inconsistent semicolons
- **Impact**: Reduces code readability
- **Recommendation**: Use consistent style:
  - Single quotes for strings
  - Semicolons at end of statements
  - 2-space indentation
  Consider adding ESLint/Prettier configuration
```

**Code Clarity Review Output**: List of clarity issues with recommendations for improvement.

---

## Step 7: DRY Principle Review 🔄

**Objective**: Identify and eliminate code duplication.

**Review Process**:

### 7.1 Manual Duplication Search

**Look for patterns**:
1. Similar-looking code blocks
2. Repeated validation logic
3. Duplicate error handling
4. Copy-pasted functions
5. Repeated API call patterns

**Example - Duplication Found**:
```javascript
// ❌ BAD: Duplicated error handling
async function searchQuotes(keyword) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) throw new Error('Not found');
            if (response.status === 429) throw new Error('Too many requests');
            if (response.status >= 500) throw new Error('Server error');
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Search failed:', error);
        throw error;
    }
}

async function getRandomQuote() {
    try {
        const response = await fetch(url);
        // Same error handling duplicated here!
        if (!response.ok) {
            if (response.status === 404) throw new Error('Not found');
            if (response.status === 429) throw new Error('Too many requests');
            if (response.status >= 500) throw new Error('Server error');
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Random quote failed:', error);
        throw error;
    }
}

// ✅ GOOD: Extracted to shared function
function handleApiError(response) {
    if (response.status === 404) throw new Error('Not found');
    if (response.status === 429) throw new Error('Too many requests');
    if (response.status >= 500) throw new Error('Server error');
    throw new Error(`HTTP ${response.status}`);
}

async function searchQuotes(keyword) {
    try {
        const response = await fetch(url);
        if (!response.ok) handleApiError(response);
        return await response.json();
    } catch (error) {
        console.error('Search failed:', error);
        throw error;
    }
}

async function getRandomQuote() {
    try {
        const response = await fetch(url);
        if (!response.ok) handleApiError(response);
        return await response.json();
    } catch (error) {
        console.error('Random quote failed:', error);
        throw error;
    }
}
```

### 7.2 Tool-Assisted Detection

**Use code duplication tools**:
```bash
# Using jscpd (JavaScript Copy-Paste Detector)
npx jscpd [project-path]

# Manual grep for repeated patterns
grep -r "specific pattern" [project-path]
```

### 7.3 Refactoring Opportunities

**Categories of duplication**:

1. **Repeated validation**:
```javascript
// Extract to function
function validateKeyword(keyword) {
    if (!keyword || typeof keyword !== 'string') {
        throw new Error('Invalid keyword');
    }
    return keyword.trim();
}
```

2. **Repeated API patterns**:
```javascript
// Extract to generic fetch wrapper
async function apiFetch(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) handleApiError(response);
    return response.json();
}
```

3. **Repeated DOM manipulation**:
```javascript
// Extract to utility
function createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.textContent = content;
    return element;
}
```

**Finding Template**:
```markdown
**Finding: DRY-001** - Duplicated Error Handling
- **Severity**: Medium
- **Category**: DRY Principle
- **Location**: api-service.js:25, api-service.js:65, api-service.js:95
- **Issue**: Same error handling logic repeated in 3 functions
- **Impact**: Changes require updating multiple locations, increases maintenance burden
- **Recommendation**: Extract to shared function [see code example above]
```

### 7.4 CSS Duplication

**Check CSS for duplication**:
```css
/* ❌ BAD: Repeated styles */
.btn-primary {
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s;
}

.btn-secondary {
    padding: 12px 24px;  /* Duplicated */
    border-radius: 8px;  /* Duplicated */
    font-weight: 600;    /* Duplicated */
    transition: all 0.3s;  /* Duplicated */
}

/* ✅ GOOD: Use shared class */
.btn {
    padding: 12px 24px;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s;
}

.btn-primary { background: blue; }
.btn-secondary { background: gray; }
```

**DRY Review Output**: List of duplication instances with refactoring suggestions.

---

## Step 8: Dependency Safety Review 📦

**Objective**: Ensure dependencies are secure, maintained, and necessary.

**Review Process**:

### 8.1 Check for package.json

**Look for dependency file**:
```bash
cat package.json
cat yarn.lock
cat package-lock.json
```

### 8.2 If Dependencies Exist

**Run security audit**:
```bash
# NPM
npm audit

# Yarn
yarn audit

# Check specific package
npm info [package-name] vulnerabilities
```

**Review each dependency**:
1. **Is it necessary?**
   - Could we write this ourselves?
   - Is it being used?
   - Can we remove it?

2. **Is it maintained?**
   - Last update date
   - GitHub stars/activity
   - Open issues count

3. **Is it vulnerable?**
   - CVE vulnerabilities
   - Security advisories
   - npm audit results

4. **Is license compatible?**
   - MIT, Apache OK for most projects
   - GPL requires consideration
   - Unknown license → investigate

**Finding Template**:
```markdown
**Finding: DEP-001** - Vulnerable Dependency
- **Severity**: Critical
- **Category**: Dependency Safety
- **Location**: package.json
- **Issue**: `lodash@4.17.15` has critical vulnerability (Prototype Pollution)
- **Impact**: Could allow arbitrary code execution
- **Recommendation**: Update to `lodash@4.17.21` or later:
  ```bash
  npm update lodash
  # or
  npm install lodash@latest
  ```
```

### 8.3 If No Dependencies (Vanilla JavaScript)

**Note in report**:
```markdown
**Dependency Safety**: ✅ N/A

This project uses Vanilla JavaScript with no external dependencies. 
No dependency vulnerabilities possible.

**Positive**: Zero supply chain risk, minimal attack surface.
```

### 8.4 Dependency Best Practices

**Check for**:
- [ ] package-lock.json committed (reproducible builds)
- [ ] .gitignore includes node_modules
- [ ] Dependencies pinned to specific versions (not ^)
- [ ] Dev dependencies separate from production
- [ ] No unused dependencies

**Finding Template**:
```markdown
**Finding: DEP-002** - Missing Lock File
- **Severity**: Medium
- **Category**: Dependency Safety
- **Location**: Root directory
- **Issue**: No package-lock.json file
- **Impact**: Non-reproducible builds, version inconsistencies
- **Recommendation**: Commit package-lock.json:
  ```bash
  npm install  # Generates lock file
  git add package-lock.json
  git commit -m "Add package lock file"
  ```
```

**Dependency Safety Review Output**: List of vulnerable, deprecated, or unnecessary dependencies.

---

## Step 9: Generate Comprehensive Report 📝

**Objective**: Create detailed, actionable review report.

**Report Structure**:

```markdown
# Code Review Report: [Project Name]

**Reviewer**: [Your Name / Code Review Agent]
**Review Date**: [Date]
**Code Version**: [Git commit hash]
**Reviewee**: [Developer Name]
**Project**: [Project Name]
**JIRA Story**: [Link if applicable]

---

## Executive Summary

**Overall Status**: ✅ APPROVED | ⚠️ CHANGES_REQUESTED | ❌ REJECTED

**Summary**: [2-3 sentence overview of review]

**Statistics**:
- **Files Reviewed**: X
- **Lines of Code**: Y
- **Critical Issues**: Z
- **High Issues**: A
- **Medium Issues**: B
- **Low Issues**: C

**Recommendation**: [Detailed reasoning for approval decision]

---

## Review Checklist Results

| Category | Status | Critical | High | Medium | Low | Notes |
|----------|--------|----------|------|--------|-----|-------|
| **Correctness** | ✅ PASS | 0 | 0 | 0 | 0 | All requirements met |
| **Security** | ⚠️ ISSUES | 1 | 2 | 1 | 0 | See findings below |
| **Error Handling** | ✅ PASS | 0 | 0 | 2 | 1 | Minor gaps |
| **Test Coverage** | ⚠️ PARTIAL | 0 | 0 | 3 | 0 | Edge cases missing |
| **Code Clarity** | ✅ GOOD | 0 | 0 | 1 | 2 | Well-written |
| **DRY Principle** | ⚠️ ISSUES | 0 | 0 | 2 | 1 | Refactoring opportunities |
| **Dependency Safety** | ✅ N/A | 0 | 0 | 0 | 0 | No dependencies |

**Legend**:
- ✅ PASS: No issues or only low-severity issues
- ⚠️ ISSUES: Medium or high issues present
- ❌ FAIL: Critical issues present

---

## Critical Issues (Must Fix Before Merge)

### 🚨 CRITICAL-001: [Title]
- **Category**: [Category]
- **Location**: [file]:[line]
- **Issue**: [What's wrong]
- **Impact**: [Why it's critical]
- **Recommendation**: [How to fix]
- **Code Example**:
  ```javascript
  // Before
  [current code]
  
  // After
  [suggested fix]
  ```

---

## High Priority Issues (Should Fix)

### ⚠️ HIGH-001: [Title]
- **Category**: [Category]
- **Location**: [file]:[line]
- **Issue**: [What's wrong]
- **Impact**: [Why it matters]
- **Recommendation**: [How to fix]

---

## Medium Priority Issues (Nice to Fix)

### 📋 MEDIUM-001: [Title]
- **Category**: [Category]
- **Location**: [file]:[line]
- **Issue**: [What could be improved]
- **Impact**: [Benefits of fixing]
- **Recommendation**: [Suggested improvement]

---

## Low Priority Issues (Optional)

### 💡 LOW-001: [Title]
- **Category**: [Category]
- **Location**: [file]:[line]
- **Issue**: [Minor improvement]
- **Recommendation**: [Optional enhancement]

---

## Positive Observations 🌟

### What Went Well:
- ✅ [Highlight 1]
- ✅ [Highlight 2]
- ✅ [Highlight 3]

### Excellent Practices:
- [Specific example of good code]
- [Clever solution]
- [Well-implemented pattern]

---

## Recommendations Summary

**Immediate Actions** (Before Merge):
1. [Critical fix 1]
2. [Critical fix 2]

**Short-Term Improvements** (Next Sprint):
1. [High priority 1]
2. [High priority 2]

**Long-Term Enhancements** (Future):
1. [Medium/Low priority improvements]

---

## Approval Decision

**Status**: [✅ APPROVED / ⚠️ CHANGES_REQUESTED / ❌ REJECTED]

**Reasoning**: [Detailed explanation]

**Conditions** (if CHANGES_REQUESTED):
- Must fix: [List critical/high issues]
- Should fix: [List important issues]
- Optional: [List nice-to-have improvements]

**Next Steps**:
1. [Action item 1]
2. [Action item 2]
3. [Follow-up item]

---

## Review Metadata

**Review Duration**: [Time spent]
**Files Reviewed**: [Count]
**Review Method**: [Manual / Automated / Both]
**Tools Used**: [List any tools]

---

**Review Complete**: ✅
**Report Generated**: [Timestamp]
**Reviewer Signature**: [Name]
```

---

## Step 10: Communicate Feedback 💬

**Objective**: Deliver feedback constructively and clearly.

**Communication Guidelines**:

1. **Start with positives**:
   - Acknowledge good work
   - Highlight clever solutions
   - Note improvements from previous reviews

2. **Be specific**:
   - Reference exact file and line numbers
   - Provide code examples
   - Show before/after

3. **Explain why**:
   - Don't just say "fix this"
   - Explain the impact
   - Educate, don't dictate

4. **Offer solutions**:
   - Provide actionable recommendations
   - Include code examples
   - Suggest alternatives

5. **Prioritize ruthlessly**:
   - Focus on critical issues first
   - Don't block PRs for minor issues
   - Balance perfectionism with pragmatism

6. **Be respectful**:
   - No condescending language
   - Assume positive intent
   - Focus on code, not developer

**Example Feedback (Good)**:
```
Great work on implementing the search feature! The code is clean and 
well-structured. I found one security issue that needs immediate attention:

CRITICAL: XSS vulnerability in quote-renderer.js:25
Using innerHTML with user content could allow script injection.
Recommend using textContent or escapeHtml() [see example in finding SEC-003].

Once this is fixed, we're good to merge! The error handling and retry
logic are excellently implemented. 👍
```

**Example Feedback (Bad)**:
```
Your code has problems. Fix them:
- Line 25 is wrong
- Don't use innerHTML
- Security is bad

Not approved.
```

---

## Approval Criteria

### ✅ APPROVED - Ready to Merge

**Requirements**:
- Zero Critical issues
- Zero High issues
- All functional requirements met
- Security measures in place
- Error handling comprehensive
- Code is maintainable

**Medium/Low issues are acceptable**

**Example**:
```
Status: ✅ APPROVED

Excellent implementation! Found only minor refactoring opportunities.
All requirements met, security hardened, error handling comprehensive.

Ready to merge. Medium issues can be addressed in future refactoring.
```

---

### ⚠️ CHANGES_REQUESTED - Fix Issues

**Requirements**:
- One or more High issues (but zero Critical)
- Issues are fixable without major rework
- Core functionality works correctly

**Example**:
```
Status: ⚠️ CHANGES_REQUESTED

Core functionality works great! Found 2 high-priority issues:
1. Missing input validation (HIGH-001)
2. Incomplete error handling for API timeouts (HIGH-002)

These are straightforward fixes. Once addressed, we're good to merge.
Medium/Low issues are optional improvements for later.
```

---

### ❌ REJECTED - Requires Significant Rework

**Requirements**:
- One or more Critical issues
- Major security vulnerabilities
- Missing core functionality
- Completely missing error handling
- No testing whatsoever

**Example**:
```
Status: ❌ REJECTED

Found critical security vulnerability (hardcoded API token) and
missing core search functionality. Requires significant rework.

Recommendations:
1. Remove hardcoded secrets → environment variables
2. Implement search feature per requirements
3. Add basic error handling
4. Create testing checklist

Let's schedule a quick sync to discuss approach.
```

---

## Success Criteria

**This skill is successful when**:
- ✅ All 7 dimensions reviewed systematically
- ✅ Every finding has clear severity and recommendation
- ✅ Report is comprehensive yet readable
- ✅ Feedback is constructive and actionable
- ✅ Developer knows exactly what to do next
- ✅ Security vulnerabilities caught (zero false negatives for critical)
- ✅ Balance between thoroughness and pragmatism

---

## Tips for Effective Code Reviews

### For Reviewers:

1. **Review in context**:
   - Understand requirements before reviewing
   - Consider architectural constraints
   - Know the project phase (MVP vs production-ready)

2. **Focus on what matters**:
   - Security > Correctness > Maintainability > Style
   - Critical bugs > Nice-to-have improvements
   - User-facing issues > Internal code cleanup

3. **Be a teacher**:
   - Explain *why*, not just *what*
   - Share knowledge and best practices
   - Help developers grow

4. **Be efficient**:
   - Use checklists to stay organized
   - Use tools for automated checks
   - Focus human time on critical thinking

5. **Be consistent**:
   - Apply same standards to all code
   - Document team standards
   - Update standards as team learns

### For Reviewees:

1. **Self-review first**:
   - Review your own code before submitting
   - Run checklist yourself
   - Fix obvious issues

2. **Provide context**:
   - Link to requirements and architecture
   - Explain complex decisions
   - Note any known limitations

3. **Be receptive**:
   - Accept feedback graciously
   - Ask questions if unclear
   - Learn from suggestions

4. **Respond quickly**:
   - Address critical issues immediately
   - Comment on each finding
   - Re-request review when ready

---

*Use this skill to conduct thorough, systematic code reviews that improve code quality, catch bugs early, and help teams deliver better software.*
