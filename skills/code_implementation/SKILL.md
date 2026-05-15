---
name: code_implementation
description: |
  Comprehensive methodology for implementing production-ready code from implementation plans.
  Provides systematic approach to coding, testing, version control, and quality assurance.
version: 1.0.0
author: SDLC Automation Team
created: 2026-05-13
type: skill
category: development
inputs:
  - impl-plan.md (implementation plan with tasks)
  - architecture.md (architectural patterns and specifications)
outputs:
  - Application source code
  - Tests and validation
  - Git commits
  - Updated JIRA subtasks
related_skills:
  - document_requirements (for documentation)
  - design_architecture (for understanding patterns)
tags:
  - implementation
  - coding
  - testing
  - git
  - quality-assurance
---

# Code Implementation Skill

**Purpose**: Transform implementation plans into working, production-ready code following best practices and architectural patterns.

**When to Use**: After implementation plan is approved and ready for development.

**Outcome**: Fully functional, tested, documented application code committed to version control.

---

## Methodology: 8-Step Code Implementation Process

### Step 1: Read Task Requirements 📖

**Objective**: Fully understand what needs to be implemented for this specific task.

**Actions**:
1. Read the task from impl-plan.md:
   - Task ID (e.g., IMPL-008)
   - Title and description
   - Acceptance criteria (checklist)
   - Priority and effort estimate
   - Component it belongs to
   - Dependencies (which tasks must complete first)
2. Check architecture.md for technical details:
   - Component specification
   - Code patterns to follow
   - API specifications
   - Design constraints
3. Understand the "Definition of Done":
   - What exactly needs to work?
   - How to validate it's complete?
   - What are the test scenarios?

**Example - Reading IMPL-008**:
```markdown
Task: IMPL-008: Implement API Service Module
Component: API Service Layer
Priority: P0
Effort: 4 hours
Dependencies: IMPL-002

Description:
Create the API service module (api-service.js) with functions to communicate with Quotable API.

Acceptance Criteria:
- [ ] searchQuotes(keyword) function implemented
- [ ] getRandomQuote() function implemented
- [ ] buildSearchUrl(keyword) helper function
- [ ] Fetch API with proper error handling
- [ ] URL encoding for search keywords
- [ ] JSON parsing with error handling
- [ ] API base URL and endpoints as constants
- [ ] Network error handling
- [ ] HTTP status error handling (404, 429, 500+)
- [ ] Timeout handling (10 seconds)

Architecture Reference: Section 5.3 Component 3
```

**Output**:
- Clear understanding of task requirements
- List of functions to implement
- Error handling scenarios identified
- Validation criteria defined

**Validation**:
- ✅ Task requirements clear
- ✅ Acceptance criteria understood
- ✅ Architecture patterns identified
- ✅ Dependencies verified complete

---

### Step 2: Plan Implementation 🗺️

**Objective**: Plan how to implement the code before writing it.

**Actions**:
1. **Break down the task** into sub-steps:
   - What functions/classes needed?
   - What's the call flow?
   - What data structures needed?
   - What error cases to handle?
2. **Identify code patterns** from architecture:
   - Function naming conventions
   - Error handling patterns
   - Code organization
   - Comment style
3. **Plan file structure**:
   - Which file to create/modify?
   - Where in the file?
   - Imports needed?
   - Exports needed?
4. **Consider edge cases**:
   - What if API is down?
   - What if input is invalid?
   - What if response is malformed?
   - What if timeout occurs?

**Example Plan for IMPL-008**:
```
File: js/api-service.js (create new)

Structure:
1. File header comment
2. Constants section (API_BASE_URL, ENDPOINTS)
3. Helper functions (buildSearchUrl)
4. Main functions (searchQuotes, getRandomQuote)
5. Error handling utilities
6. Module exports (if applicable)

Functions to implement:
- searchQuotes(keyword, limit=10): Searches quotes by keyword
  → Encode keyword
  → Build URL
  → Fetch with timeout
  → Handle errors
  → Parse JSON
  → Return results array

- getRandomQuote(): Gets random quote
  → Build URL
  → Fetch with timeout
  → Handle errors
  → Parse JSON
  → Return quote object

- buildSearchUrl(keyword, limit): Helper to construct URL
  → Encode parameters
  → Return full URL

Error handling:
- Network errors → Throw with message "Network error"
- 404 → Throw "Not found"
- 429 → Throw "Rate limited"
- 500+ → Throw "Server error"
- Timeout → AbortSignal.timeout(10000)
```

**Output**:
- Implementation plan (pseudocode or outline)
- File structure defined
- Edge cases identified

**Validation**:
- ✅ Plan covers all acceptance criteria
- ✅ Edge cases considered
- ✅ Architecture patterns incorporated

---

### Step 3: Write Production-Ready Code 💻

**Objective**: Write clean, maintainable, well-documented code that works correctly.

**Actions**:
1. **Create/open file** as planned
2. **Write file header**:
   ```javascript
   /**
    * @file api-service.js
    * @description API service for communicating with Quotable API
    * @author Development Agent
    * @date 2026-05-13
    * @see Architecture Section 5.3 Component 3
    */
   ```
3. **Write code incrementally**:
   - Start with constants and simple functions
   - Then main functions
   - Then error handling
   - Build up complexity gradually
4. **Follow coding standards**:
   - Use architecture's naming conventions
   - Follow indentation style
   - Use consistent quote style
   - Add semicolons (if style requires)
5. **Add documentation**:
   - JSDoc for all functions
   - Inline comments for complex logic
   - Examples in comments where helpful
6. **Handle errors properly**:
   - Try-catch blocks
   - Meaningful error messages
   - Error logging
   - Graceful failure

**Code Quality Checklist**:
```
While writing code, ensure:
✅ Clear, descriptive names (searchQuotes not sq)
✅ Functions do one thing (Single Responsibility)
✅ No magic numbers (use constants)
✅ No code duplication (DRY principle)
✅ Error handling for all failure modes
✅ Input validation where needed
✅ Comments explain WHY, not just WHAT
✅ JSDoc documentation complete
✅ No TODOs or placeholders
✅ Security considerations (XSS, injection)
✅ Performance considerations (caching, optimization)
```

**Example Implementation**:
```javascript
/**
 * @file api-service.js
 * @description API service for communicating with Quotable API
 * @author Development Agent
 * @date 2026-05-13
 * @see Architecture Section 5.3 Component 3
 */

// Constants
const API_BASE_URL = 'https://api.quotable.io';
const REQUEST_TIMEOUT = 10000; // 10 seconds
const DEFAULT_LIMIT = 10;

const ENDPOINTS = {
    search: '/quotes',
    random: '/random'
};

/**
 * Build search URL with encoded parameters
 * @private
 * @param {string} keyword - Search keyword
 * @param {number} limit - Maximum results
 * @returns {string} Complete URL
 */
function buildSearchUrl(keyword, limit) {
    const params = new URLSearchParams({
        query: keyword,
        limit: limit
    });
    return `${API_BASE_URL}${ENDPOINTS.search}?${params}`;
}

/**
 * Search for quotes by keyword
 * @param {string} keyword - The search term
 * @param {number} [limit=10] - Maximum number of results
 * @returns {Promise<Array>} Array of quote objects
 * @throws {Error} If API request fails
 * @example
 * const quotes = await searchQuotes('happiness');
 * console.log(quotes); // [{content: '...', author: '...'}, ...]
 */
async function searchQuotes(keyword, limit = DEFAULT_LIMIT) {
    // Input validation
    if (!keyword || typeof keyword !== 'string') {
        throw new Error('Invalid keyword: must be a non-empty string');
    }
    
    try {
        const url = buildSearchUrl(keyword, limit);
        const response = await fetch(url, {
            signal: AbortSignal.timeout(REQUEST_TIMEOUT)
        });
        
        // Handle HTTP errors
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error('No quotes found');
            } else if (response.status === 429) {
                throw new Error('Too many requests. Please wait.');
            } else if (response.status >= 500) {
                throw new Error('Server error. Please try again.');
            } else {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
        }
        
        const data = await response.json();
        return data.results || [];
        
    } catch (error) {
        // Network or timeout errors
        if (error.name === 'AbortError') {
            console.error('API request timed out');
            throw new Error('Request timed out. Please try again.');
        }
        console.error('API Error (searchQuotes):', error);
        throw error;
    }
}

/**
 * Get a random inspirational quote
 * @returns {Promise<Object>} Random quote object with content, author, tags
 * @throws {Error} If API request fails
 * @example
 * const quote = await getRandomQuote();
 * console.log(`"${quote.content}" - ${quote.author}`);
 */
async function getRandomQuote() {
    try {
        const url = `${API_BASE_URL}${ENDPOINTS.random}`;
        const response = await fetch(url, {
            signal: AbortSignal.timeout(REQUEST_TIMEOUT)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        return await response.json();
        
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Request timed out. Please try again.');
        }
        console.error('API Error (getRandomQuote):', error);
        throw error;
    }
}

// Export for ES modules or Node.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { searchQuotes, getRandomQuote };
}
```

**Output**:
- Complete, functional code file
- All acceptance criteria implemented
- Proper documentation
- Error handling included

**Validation**:
- ✅ Code compiles/runs without errors
- ✅ All functions implemented
- ✅ Error handling complete
- ✅ Documentation complete

---

### Step 4: Test Locally 🧪

**Objective**: Verify the code works correctly before committing.

**Actions**:
1. **Manual testing** in browser:
   - Open in browser (use Live Server if needed)
   - Open Developer Console
   - Test each function manually
   - Verify expected behavior
2. **Test happy path**:
   - Call function with valid inputs
   - Verify correct output
   - Check console for errors
3. **Test error paths**:
   - Invalid inputs
   - Network failures (throttle in DevTools)
   - API errors (simulate with wrong URL)
   - Timeout (set very low timeout to test)
4. **Test edge cases**:
   - Empty strings
   - Special characters
   - Very long strings
   - Null/undefined
5. **Visual inspection** (for UI components):
   - Does it look right?
   - Responsive on different screens?
   - Accessible (keyboard navigation)?

**Example Testing for IMPL-008**:
```javascript
// Open browser console and test:

// Test 1: Search with valid keyword
searchQuotes('happiness').then(quotes => {
    console.log('Test 1 PASS:', quotes.length > 0);
    console.log('Sample quote:', quotes[0]);
});

// Test 2: Search with special characters
searchQuotes('life & death').then(quotes => {
    console.log('Test 2 PASS:', quotes.length >= 0);
});

// Test 3: Random quote
getRandomQuote().then(quote => {
    console.log('Test 3 PASS:', quote.content && quote.author);
    console.log('Random quote:', quote.content);
});

// Test 4: Error handling - invalid input
try {
    await searchQuotes('');
} catch (error) {
    console.log('Test 4 PASS:', error.message.includes('Invalid'));
}

// Test 5: Network timeout (reduce timeout to 100ms in code)
// Should timeout and show appropriate error

// Expected results:
// ✅ Test 1: Returns array of quotes
// ✅ Test 2: Handles special characters correctly
// ✅ Test 3: Returns random quote object
// ✅ Test 4: Throws error for invalid input
// ✅ Test 5: Handles timeout gracefully
```

**Testing Checklist**:
- [ ] All functions work with valid inputs
- [ ] Error handling works (try invalid inputs)
- [ ] No console errors (unless expected)
- [ ] Performance acceptable
- [ ] UI looks correct (for UI components)
- [ ] Responsive design works (for UI)
- [ ] Accessible (keyboard, screen reader)

**Output**:
- Test results documented
- Bugs identified (if any)
- Fixes applied (if needed)

**Validation**:
- ✅ All acceptance criteria tested
- ✅ All tests pass
- ✅ No critical bugs
- ✅ Ready for commit

---

### Step 5: Code Review (Self) 👀

**Objective**: Review your own code for quality, security, and best practices.

**Actions**:
1. **Read through entire file**:
   - Does it make sense?
   - Is it easy to understand?
   - Any confusing parts?
2. **Check against checklist**:
   - Naming conventions followed?
   - Error handling complete?
   - Documentation adequate?
   - No security issues?
   - No performance issues?
3. **Look for common issues**:
   - Hardcoded values
   - Code duplication
   - Missing error handling
   - Poor naming
   - Complex functions (> 50 lines)
   - Deep nesting (> 3 levels)
4. **Security review**:
   - Input validation?
   - Output escaping (for UI)?
   - No sensitive data logged?
   - XSS prevention?
   - Injection prevention?
5. **Performance review**:
   - Efficient algorithms?
   - No unnecessary loops?
   - Lazy loading where appropriate?
   - Caching opportunities?

**Code Review Checklist**:
```
Quality:
✅ Code is readable and maintainable
✅ Functions are small and focused
✅ Names are clear and descriptive
✅ Comments explain complex logic
✅ No code duplication (DRY)
✅ Consistent formatting

Functionality:
✅ All acceptance criteria met
✅ Edge cases handled
✅ Error handling complete
✅ Tests pass

Security:
✅ Input validated
✅ Output escaped (for UI)
✅ No XSS vulnerabilities
✅ No injection vulnerabilities
✅ HTTPS used for APIs
✅ No sensitive data in logs

Performance:
✅ Efficient algorithms
✅ No unnecessary computations
✅ Caching used where appropriate
✅ Timeouts configured
✅ Bundle size acceptable

Documentation:
✅ File header present
✅ JSDoc for all functions
✅ Complex logic commented
✅ Examples provided where helpful
```

**Output**:
- Code review notes
- Issues identified
- Refactoring applied (if needed)

**Validation**:
- ✅ Code meets quality standards
- ✅ No security issues
- ✅ No performance issues
- ✅ Ready for commit

---

### Step 6: Commit to Version Control 📦

**Objective**: Save working code to git repository with clear commit message.

**Actions**:
1. **Stage changes**:
   ```bash
   git add js/api-service.js
   ```
2. **Write commit message** following convention:
   ```
   Format: <type>(<scope>): <description>
   
   Types: feat, fix, docs, style, refactor, test, chore
   Scope: Component or area
   Description: Clear, imperative mood ("Add" not "Added")
   
   Example:
   feat(api): Implement API service module (IMPL-008)
   
   - Add searchQuotes function with error handling
   - Add getRandomQuote function
   - Implement timeout and retry logic
   - Add comprehensive JSDoc documentation
   
   Acceptance criteria: All 10 criteria met
   Testing: Manual testing passed
   ```
3. **Commit**:
   ```bash
   git commit -m "feat(api): Implement API service module (IMPL-008)

   - Add searchQuotes function with error handling
   - Add getRandomQuote function
   - Implement timeout and retry logic
   - Add comprehensive JSDoc documentation
   
   Acceptance criteria: All 10 criteria met
   Testing: Manual testing passed"
   ```
4. **Push to remote** (if applicable):
   ```bash
   git push origin main
   ```

**Commit Message Best Practices**:
```
Good:
✅ feat(api): Implement API service module (IMPL-008)
✅ fix(ui): Fix quote card layout on mobile
✅ docs(readme): Add installation instructions
✅ refactor(utils): Extract common DOM helpers

Bad:
❌ "work in progress"
❌ "fix stuff"
❌ "update code"
❌ "changes"
```

**Output**:
- Code committed to git
- Clear commit message
- Changes tracked in version control

**Validation**:
- ✅ Changes committed
- ✅ Commit message descriptive
- ✅ Reference to task ID included
- ✅ Pushed to remote (if applicable)

---

### Step 7: Update JIRA Subtask 🎫

**Objective**: Update JIRA to reflect progress and completion.

**Actions**:
1. **Find JIRA subtask**: Use task ID (e.g., IMPL-008)
2. **Update status**:
   - When starting: Move to "In Progress"
   - When complete: Move to "Done"
3. **Add comment** with implementation details:
   ```
   ✅ Implemented API service module
   
   **File**: js/api-service.js
   **Functions**:
   - searchQuotes(keyword, limit)
   - getRandomQuote()
   - buildSearchUrl() [helper]
   
   **Features**:
   - Full error handling (network, timeout, HTTP status)
   - Input validation
   - 10-second timeout
   - Comprehensive JSDoc documentation
   
   **Testing**:
   - Manual testing: All scenarios passed
   - Error handling: Tested with invalid inputs
   - Performance: Response time < 1s
   
   **Commit**: abc1234 - feat(api): Implement API service module
   
   All acceptance criteria met ✅
   ```
4. **Link commit** (if JIRA integration supports it)
5. **Update story points** (if estimates changed)

**JIRA Update Template**:
```
✅ Task Complete: [Task Title]

File(s): [list of files created/modified]
Commit: [commit hash] - [commit message]

Implementation Notes:
- [Key implementation details]
- [Any decisions made]
- [Any deviations from plan]

Testing:
- [Test scenarios executed]
- [Test results]

Status: Done ✅
All acceptance criteria met.
```

**Output**:
- JIRA subtask updated
- Status changed to Done
- Comment added with details

**Validation**:
- ✅ JIRA subtask status updated
- ✅ Comment added
- ✅ Commit linked (if applicable)

---

### Step 8: Verify Integration 🔗

**Objective**: Ensure the implemented task integrates correctly with existing code.

**Actions**:
1. **Integration testing**:
   - Does new code work with existing code?
   - Any breaking changes?
   - Dependencies satisfied?
2. **Regression testing**:
   - Do existing features still work?
   - Nothing broke?
3. **End-to-end testing** (if applicable):
   - Full user flow works?
   - All features together work?
4. **Review dependency chain**:
   - What depends on this task?
   - Are dependents ready to implement?
5. **Update documentation** (if needed):
   - README updated?
   - Architecture notes updated?
   - API docs updated?

**Integration Checklist**:
- [ ] New code works independently
- [ ] New code works with existing code
- [ ] No existing functionality broken
- [ ] Dependencies properly used
- [ ] Exports/imports correct
- [ ] Documentation updated

**Output**:
- Integration verified
- Regression testing passed
- Ready for next task

**Validation**:
- ✅ Integration successful
- ✅ No regressions
- ✅ Ready to proceed
- ✅ Next tasks unblocked (if applicable)

---

## Code Quality Standards

### Naming Conventions
```javascript
// ✅ Good
function searchQuotes(keyword) { }
const API_BASE_URL = 'https://api.quotable.io';
let isLoading = false;
class QuoteRenderer { }

// ❌ Bad
function sq(k) { }
const url = 'https://api.quotable.io';
let l = false;
class qr { }
```

### Function Size
```javascript
// ✅ Good - Small, focused functions
function searchQuotes(keyword) {
    validateKeyword(keyword);
    const url = buildSearchUrl(keyword);
    return fetchQuotes(url);
}

function validateKeyword(keyword) {
    if (!keyword || typeof keyword !== 'string') {
        throw new Error('Invalid keyword');
    }
}

// ❌ Bad - Large, multi-responsibility function
function searchQuotes(keyword) {
    // 100+ lines of code doing everything
}
```

### Error Handling
```javascript
// ✅ Good
async function searchQuotes(keyword) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Search failed:', error);
        throw new Error('Unable to search quotes. Please try again.');
    }
}

// ❌ Bad - Silent failure
async function searchQuotes(keyword) {
    const response = await fetch(url);
    return await response.json(); // What if this fails?
}
```

### Documentation
```javascript
// ✅ Good
/**
 * Search for quotes by keyword
 * @param {string} keyword - The search term
 * @param {number} [limit=10] - Maximum results
 * @returns {Promise<Array>} Array of quote objects
 * @throws {Error} If API request fails
 * @example
 * const quotes = await searchQuotes('happiness');
 */
async function searchQuotes(keyword, limit = 10) { }

// ❌ Bad - No documentation
async function searchQuotes(keyword, limit = 10) { }
```

---

## Testing Strategies

### Unit Testing (Manual)
```javascript
// Test individual functions
console.log('Testing searchQuotes...');
searchQuotes('happiness').then(quotes => {
    console.assert(Array.isArray(quotes), 'Should return array');
    console.assert(quotes.length > 0, 'Should return results');
    console.log('✅ searchQuotes works');
});
```

### Integration Testing
```javascript
// Test components working together
console.log('Testing search flow...');
async function testSearchFlow() {
    // 1. User enters keyword
    const keyword = 'happiness';
    
    // 2. Call API
    const quotes = await searchQuotes(keyword);
    
    // 3. Render results
    renderQuotes(quotes);
    
    // 4. Verify UI updated
    const quoteCards = document.querySelectorAll('.quote-card');
    console.assert(quoteCards.length > 0, 'Quotes rendered');
    console.log('✅ Search flow works');
}
```

### Error Testing
```javascript
// Test error scenarios
console.log('Testing error handling...');

// Invalid input
try {
    await searchQuotes('');
    console.error('❌ Should throw error');
} catch (error) {
    console.log('✅ Invalid input handled');
}

// Network error (throttle network in DevTools)
try {
    await searchQuotes('test');
    console.log('✅ Network error handled');
} catch (error) {
    console.log('✅ Network error caught:', error.message);
}
```

---

## Best Practices

### Code Organization
1. **File structure**:
   - One component per file
   - Group related functions
   - Clear exports/imports
2. **Function order**:
   - Public functions first
   - Private functions last
   - Helper functions near where used
3. **Constant placement**:
   - Top of file
   - Grouped by purpose
   - Clear naming

### Performance
1. **Optimize critical paths**:
   - Minimize DOM operations
   - Use event delegation
   - Debounce expensive operations
2. **Lazy loading**:
   - Load resources when needed
   - Don't load everything upfront
3. **Caching**:
   - Cache API responses
   - Cache DOM queries
   - Cache computed values

### Security
1. **Input validation**:
   - Validate all user inputs
   - Sanitize before use
   - Use whitelist, not blacklist
2. **Output escaping**:
   - Escape HTML before rendering
   - Use textContent, not innerHTML
   - Prevent XSS attacks
3. **API security**:
   - Use HTTPS always
   - Validate responses
   - Handle errors securely

---

## Anti-Patterns to Avoid

❌ **Placeholder code**:
```javascript
// TODO: Implement this
function searchQuotes(keyword) {
    return [];
}
```

❌ **Magic numbers**:
```javascript
setTimeout(callback, 10000); // What is 10000?
```
✅ **Use constants**:
```javascript
const REQUEST_TIMEOUT = 10000; // 10 seconds
setTimeout(callback, REQUEST_TIMEOUT);
```

❌ **Deep nesting**:
```javascript
if (a) {
    if (b) {
        if (c) {
            // Too deep!
        }
    }
}
```
✅ **Early returns**:
```javascript
if (!a) return;
if (!b) return;
if (!c) return;
// Much clearer
```

❌ **God functions**:
```javascript
function handleEverything() {
    // 500 lines of code
}
```
✅ **Small functions**:
```javascript
function handleSearch() { }
function validateInput() { }
function fetchResults() { }
function renderResults() { }
```

---

## Success Criteria

**This skill is successful when**:
- ✅ All acceptance criteria implemented
- ✅ Code is clean and maintainable
- ✅ Tests pass (manual or automated)
- ✅ No critical bugs
- ✅ Performance acceptable
- ✅ Security hardened
- ✅ Documentation complete
- ✅ Committed to version control
- ✅ JIRA updated
- ✅ Ready for production

---

*Use this skill to write high-quality, production-ready code from implementation plans. Focus on clarity, maintainability, and correctness over cleverness.*
