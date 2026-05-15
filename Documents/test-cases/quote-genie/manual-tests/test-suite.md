# QuoteGenie Manual Test Suite

**Project**: QuoteGenie  
**Version**: 1.0  
**Last Updated**: May 13, 2026  
**Test Framework**: Gherkin BDD  
**Total Test Scenarios**: 67

---

## Test Suite Overview

This test suite provides comprehensive coverage of all QuoteGenie functional requirements using Behavior-Driven Development (BDD) format with Gherkin syntax.

### Coverage Summary

| Requirement | Feature File | Scenarios | Priority |
|-------------|--------------|-----------|----------|
| FR-1: Keyword Search | [search.feature](./search.feature) | 10 | Critical |
| FR-2: Quote Display | [display.feature](./display.feature) | 10 | Critical |
| FR-3: Copy to Clipboard | [copy.feature](./copy.feature) | 10 | High |
| FR-4: Random Quote | [random-quote.feature](./random-quote.feature) | 12 | High |
| FR-5: Input Validation | [validation.feature](./validation.feature) | 15 | Critical |
| FR-6: Responsive Design | [responsive.feature](./responsive.feature) | 15 | Critical |

**Total**: 67 test scenarios across 6 features

---

## Test Categories

### By Priority

- **@critical**: 21 scenarios (must-pass for release)
- **@high**: 18 scenarios (important functionality)
- **@medium**: 15 scenarios (should work correctly)
- **@low**: 13 scenarios (nice-to-have)

### By Type

- **@smoke**: 15 scenarios (quick sanity checks)
- **@regression**: 40 scenarios (full regression suite)
- **@negative**: 12 scenarios (error handling)
- **@edge-case**: 8 scenarios (boundary conditions)
- **@performance**: 6 scenarios (performance validation)
- **@accessibility**: 6 scenarios (accessibility compliance)
- **@responsive**: 15 scenarios (responsive design)

---

## Feature Files

### 1. search.feature (FR-1)
**Purpose**: Validate keyword-based quote search functionality

**Key Scenarios**:
- Valid keyword search returns results
- Case-insensitive search
- Whitespace trimming
- Loading indicator behavior
- Result count validation (1-10 quotes)
- Partial keyword matching
- Enter key support
- Empty results handling
- Multiple consecutive searches
- Single character searches

**Critical Paths**:
- ✅ Search with valid keyword (TC-001)
- ✅ Loading indicator during search (TC-002)
- ✅ Empty results message (TC-003)

---

### 2. display.feature (FR-2)
**Purpose**: Validate quote display formatting and presentation

**Key Scenarios**:
- Quote text and author display
- Individual card layout
- Long quote text handling
- Empty state display
- Scroll behavior
- Semantic HTML structure
- Tag display
- Responsive layouts (mobile, tablet, desktop)

**Critical Paths**:
- ✅ Each quote shows text and author (TC-011)
- ✅ Multiple quotes in separate cards (TC-012)
- ✅ Friendly no-results message (TC-013)

---

### 3. copy.feature (FR-3)
**Purpose**: Validate copy-to-clipboard functionality

**Key Scenarios**:
- Successful copy operation
- Visual feedback ("Copied!" button state)
- Error handling when clipboard unavailable
- Correct quote format in clipboard
- Multiple quote copying
- Toast notification
- Accessibility (aria-labels)
- Special character handling
- Performance (< 100ms)

**Critical Paths**:
- ✅ Copy quote successfully (TC-021)
- ✅ Visual confirmation displayed (TC-022)
- ✅ Correct format: "Quote" - Author (TC-023)

---

### 4. random-quote.feature (FR-4)
**Purpose**: Validate random quote generation

**Key Scenarios**:
- Random quote display
- Multiple clicks return different quotes
- Loading indicator
- Search input clearing
- Previous results clearing
- Performance (< 2s)
- API failure handling
- Copy functionality on random quotes
- Successive random quote fetches
- Keyboard accessibility
- Tag display

**Critical Paths**:
- ✅ Random quote displays (TC-031)
- ✅ Different quotes on multiple clicks (TC-032)
- ✅ Loading indicator shown (TC-033)

---

### 5. validation.feature (FR-5)
**Purpose**: Validate input validation and error handling

**Key Scenarios**:
- Empty input error
- Whitespace-only error
- Special characters allowed
- Numbers allowed
- Maximum length (100 chars) accepted
- Over-limit (>100 chars) rejected
- Very long input (500 chars) rejected
- Error dismissal
- Error clearing on valid input
- Accessibility of errors
- Enter key validation
- Client-side instant validation
- Emoji handling

**Critical Paths**:
- ✅ Empty search shows error (TC-041)
- ✅ Whitespace treated as empty (TC-042)
- ✅ Over-limit input rejected (TC-043)

---

### 6. responsive.feature (FR-6)
**Purpose**: Validate responsive design across devices

**Key Scenarios**:
- Mobile layout (< 768px)
- Tablet layout (768-1024px)
- Desktop layout (> 1024px)
- Browser resize adaptation
- Device rotation
- Touch target sizing (44x44px)
- Small mobile (320px)
- Large desktop (2560px)
- Mobile search optimization
- Mobile button tappability
- Tablet landscape
- Performance (no layout shift)
- Accessibility maintenance
- Image/icon scaling
- Mobile-first approach

**Critical Paths**:
- ✅ Mobile layout adapts (TC-051)
- ✅ Desktop shows full layout (TC-052)
- ✅ Touch targets sized correctly (TC-053)

---

## Test Execution Guide

### Prerequisites
- QuoteGenie application running (locally or deployed)
- Modern web browser (Chrome 90+, Firefox 88+, Safari 14+)
- Network connection for API calls

### Smoke Test Suite (15 scenarios, ~15 minutes)
Run these tests first to verify basic functionality:

```bash
# Filter by @smoke tag
grep -r "@smoke" *.feature
```

**Smoke Tests**:
1. Search with valid keyword
2. Loading indicator during search
3. Random quote displays
4. Copy quote successfully
5. Empty search validation error
6. Mobile layout adapts
7. Desktop layout correct

### Full Regression Suite (67 scenarios, ~90 minutes)
Run complete test suite before releases:

```bash
# Run all scenarios
# Execute manually or use automation tools
```

### Priority-Based Execution

**Critical Priority** (21 scenarios):
- All @critical scenarios must pass for release
- Focus on core functionality

**High Priority** (18 scenarios):
- Should pass before release
- Important user features

**Medium/Low Priority** (28 scenarios):
- Can be deferred if critical issues found
- Enhancement and edge case validation

---

## Test Data

### Valid Search Keywords
- "happiness"
- "success"
- "wisdom"
- "motivation"
- "inspiration"
- "courage"
- "hope"
- "faith"
- "peace"
- "joy"

### Invalid/Edge Case Inputs
- "" (empty)
- "   " (whitespace)
- "@#$%^&*()" (special characters)
- "123456" (numbers)
- "a".repeat(100) (max length)
- "a".repeat(101) (over limit)
- "😊💪" (emoji)
- "xyznonexistent123" (no results)

### Device Sizes for Responsive Testing
- Mobile: 320px, 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1920px, 2560px

---

## Reporting

### Test Execution Record Template

| Test ID | Scenario | Status | Date | Tester | Notes |
|---------|----------|--------|------|--------|-------|
| TC-001  | Search with valid keyword | PASS | 2026-05-13 | Agent | All assertions passed |

### Status Values
- **PASS**: All steps successful, all assertions passed
- **FAIL**: One or more steps failed
- **BLOCKED**: Cannot execute due to dependency
- **SKIP**: Intentionally not executed

### Defect Report Template

**Defect ID**: DEF-XXX  
**Test Scenario**: [Scenario name]  
**Severity**: Critical/High/Medium/Low  
**Status**: Open/In Progress/Resolved  

**Steps to Reproduce**:
1. Step 1
2. Step 2

**Expected**: [Expected behavior]  
**Actual**: [Actual behavior]  
**Screenshot**: [Link to screenshot]

---

## Automation Readiness

These Gherkin scenarios are designed to be:
- **Automatable**: Can be translated to Playwright/Selenium tests
- **Clear**: Unambiguous steps
- **Independent**: No dependencies between scenarios
- **Maintainable**: Easy to update

### Recommended Automation Priority
1. Search functionality (FR-1) - High value, stable
2. Input validation (FR-5) - Fast to execute
3. Random quote (FR-4) - API integration
4. Copy functionality (FR-3) - Browser API
5. Display (FR-2) - Visual verification
6. Responsive (FR-6) - Requires viewport changes

---

## Version History

**v1.0** (May 13, 2026)
- Initial test suite creation
- 67 scenarios across 6 features
- Full FR-1 to FR-6 coverage
- BDD Gherkin format

---

## Notes

- All scenarios follow Given-When-Then pattern
- Tags enable flexible test execution
- Scenarios are independent (can run in any order)
- Background sections reduce duplication
- Accessible features validated with @accessibility tags
- Performance requirements specified where applicable

---

**Test Suite Complete**: Ready for manual execution or automation implementation.

For automated test execution, see: [../integration-tests/](../integration-tests/)
