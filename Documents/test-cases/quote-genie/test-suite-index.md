# QuoteGenie - Test Suite Index

**Project**: QuoteGenie  
**Version**: 1.0  
**Date**: May 14, 2026  
**Test Framework**: Gherkin BDD  
**Automation Tool**: Playwright

---

## Quick Stats

| Metric | Count |
|--------|-------|
| Total Test Scenarios | 52 |
| HIGH Priority | 25 (48%) |
| MEDIUM Priority | 19 (37%) |
| LOW Priority | 8 (15%) |
| Automated Tests | 25 (48%) |
| Manual Tests | 27 (52%) |

---

## Test Suite Structure

```
Documents/test-cases/quote-genie/manual-tests/
├── search.feature           # FR-1: Keyword-Based Quote Search (10 scenarios)
├── display.feature          # FR-2: Quote Display (8 scenarios)
├── copy.feature             # FR-3: Copy Quote to Clipboard (8 scenarios)
├── random-quote.feature     # FR-4: Random Quote Feature (8 scenarios)
├── validation.feature       # FR-5: Input Validation (9 scenarios)
└── responsive.feature       # FR-6: Responsive Design (11 scenarios)
```

---

## Feature Files

### 1. search.feature - Keyword-Based Quote Search (FR-1)
**Location**: `Documents/test-cases/quote-genie/manual-tests/search.feature`  
**Total Scenarios**: 10  
**HIGH Priority**: 4 (all automated)  
**MEDIUM Priority**: 4  
**LOW Priority**: 2

#### Scenarios:
1. ✅ **[HIGH]** Search with valid single keyword (@smoke, @automate)
2. ✅ **[HIGH]** Search results display correctly (@smoke, @automate)
3. ✅ **[HIGH]** Search with case-insensitive keyword (@regression, @automate)
4. 📝 **[MEDIUM]** Search with keyword containing spaces (@regression)
5. 📝 **[MEDIUM]** Search with partial keyword matching (@regression)
6. ✅ **[HIGH]** Search with no results found (@negative, @automate)
7. 📝 **[MEDIUM]** Search displays loading indicator (@performance)
8. 📝 **[LOW]** Multiple consecutive searches (@regression)
9. 📝 **[LOW]** Search with special characters (@edge-case)
10. 📝 **[MEDIUM]** Search with keyboard navigation (@accessibility)

---

### 2. display.feature - Quote Display (FR-2)
**Location**: `Documents/test-cases/quote-genie/manual-tests/display.feature`  
**Total Scenarios**: 8  
**HIGH Priority**: 3 (all automated)  
**MEDIUM Priority**: 3  
**LOW Priority**: 2

#### Scenarios:
1. ✅ **[HIGH]** Quotes display with author attribution (@smoke, @automate)
2. ✅ **[HIGH]** Multiple quotes displayed as individual cards (@smoke, @automate)
3. 📝 **[MEDIUM]** Long quote text displays properly (@regression)
4. ✅ **[HIGH]** No results message displayed when no quotes found (@negative, @automate)
5. 📝 **[MEDIUM]** Results remain readable when scrolling (@regression)
6. 📝 **[LOW]** Quote cards have consistent styling (@ui)
7. 📝 **[LOW]** Quote with special Unicode characters displays correctly (@edge-case)
8. 📝 **[MEDIUM]** Quotes display properly on different screen sizes (@responsive)

---

### 3. copy.feature - Copy Quote to Clipboard (FR-3)
**Location**: `Documents/test-cases/quote-genie/manual-tests/copy.feature`  
**Total Scenarios**: 8  
**HIGH Priority**: 3 (all automated)  
**MEDIUM Priority**: 3  
**LOW Priority**: 2

#### Scenarios:
1. ✅ **[HIGH]** Copy quote with copy button click (@smoke, @automate)
2. ✅ **[HIGH]** Copy button provides visual feedback (@smoke, @automate)
3. 📝 **[MEDIUM]** Copied quote format is correct (@regression)
4. ✅ **[HIGH]** Copy failure shows error message (@negative, @automate)
5. 📝 **[MEDIUM]** Multiple consecutive copy actions (@regression)
6. 📝 **[MEDIUM]** Copy button accessible via keyboard (@accessibility)
7. 📝 **[LOW]** Copy very long quote (@edge-case)
8. 📝 **[LOW]** Copy works in different browsers (@browser-compat)

---

### 4. random-quote.feature - Random Quote Feature (FR-4)
**Location**: `Documents/test-cases/quote-genie/manual-tests/random-quote.feature`  
**Total Scenarios**: 8  
**HIGH Priority**: 3 (all automated)  
**MEDIUM Priority**: 4  
**LOW Priority**: 1

#### Scenarios:
1. ✅ **[HIGH]** Random quote button displays a quote (@smoke, @automate)
2. ✅ **[HIGH]** Random quote shows loading indicator (@smoke, @automate)
3. 📝 **[MEDIUM]** Clicking random quote multiple times gives different quotes (@regression)
4. 📝 **[MEDIUM]** Random quote clears previous search results (@regression)
5. ✅ **[HIGH]** Random quote handles API failure gracefully (@negative, @automate)
6. 📝 **[MEDIUM]** Random quote loads within acceptable time (@performance)
7. 📝 **[LOW]** Random quote button accessible when page loads (@edge-case)
8. 📝 **[MEDIUM]** Random quote button accessible via keyboard (@accessibility)

---

### 5. validation.feature - Input Validation (FR-5)
**Location**: `Documents/test-cases/quote-genie/manual-tests/validation.feature`  
**Total Scenarios**: 9  
**HIGH Priority**: 4 (all automated)  
**MEDIUM Priority**: 4  
**LOW Priority**: 1

#### Scenarios:
1. ✅ **[HIGH]** Empty search shows error message (@smoke, @automate)
2. ✅ **[HIGH]** Search with only spaces treated as empty (@regression, @automate)
3. 📝 **[MEDIUM]** Special characters allowed in search (@regression)
4. ✅ **[HIGH]** Very long input truncated with warning (@negative, @automate)
5. 📝 **[MEDIUM]** Error message dismissible (@regression)
6. 📝 **[MEDIUM]** Error clears when valid input entered (@regression)
7. 📝 **[LOW]** Paste text into search box validates correctly (@edge-case)
8. 📝 **[MEDIUM]** Error message accessible to screen readers (@accessibility)
9. 📝 **[LOW]** Client-side validation provides immediate feedback (@performance)

---

### 6. responsive.feature - Responsive Design (FR-6)
**Location**: `Documents/test-cases/quote-genie/manual-tests/responsive.feature`  
**Total Scenarios**: 11  
**HIGH Priority**: 3 (all automated)  
**MEDIUM Priority**: 5  
**LOW Priority**: 3

#### Scenarios:
1. ✅ **[HIGH]** Application loads on mobile viewport (< 768px) (@smoke, @automate)
2. ✅ **[HIGH]** Application loads on tablet viewport (768-1024px) (@smoke, @automate)
3. 📝 **[MEDIUM]** Application loads on desktop viewport (> 1024px) (@regression)
4. 📝 **[MEDIUM]** Layout adapts when rotating mobile device (@regression)
5. ✅ **[HIGH]** Touch targets are appropriately sized on mobile (@regression, @automate)
6. 📝 **[MEDIUM]** Quote cards stack vertically on mobile (@regression)
7. 📝 **[MEDIUM]** Search input responsive on different screens (@responsive)
8. 📝 **[LOW]** Very small viewport handling (320px) (@edge-case)
9. 📝 **[LOW]** Responsive layout transitions are smooth (@performance)
10. 📝 **[MEDIUM]** Responsive design maintains accessibility (@accessibility)
11. 📝 **[LOW]** Responsive design works across browsers (@browser-compat)

---

## Tag Index

### By Priority
- `@high-priority`: 25 scenarios (all automated)
- `@medium-priority`: 19 scenarios (manual)
- `@low-priority`: 8 scenarios (manual)

### By Type
- `@smoke`: 13 scenarios (critical path, all HIGH priority)
- `@regression`: 22 scenarios (functional validation)
- `@negative`: 6 scenarios (error handling)
- `@edge-case`: 5 scenarios (boundary conditions)
- `@accessibility`: 5 scenarios (keyboard/screen reader)
- `@performance`: 3 scenarios (timing/speed)
- `@responsive`: 2 scenarios (layout adaptation)
- `@ui`: 1 scenario (visual styling)
- `@browser-compat`: 2 scenarios (cross-browser)

### By Automation
- `@automate`: 25 scenarios (all HIGH priority)
- Manual only: 27 scenarios (MEDIUM and LOW priority)

---

## Test Execution Guidelines

### Running Automated Tests

#### All Automated Tests
```bash
# Run all HIGH priority automated tests
npm run test:automated

# Or with Playwright
npx playwright test --grep="@automate"
```

#### Smoke Tests Only
```bash
# Run critical path tests
npx playwright test --grep="@smoke"
```

#### By Feature
```bash
# Run specific feature
npx playwright test search.feature
npx playwright test display.feature
npx playwright test copy.feature
npx playwright test random-quote.feature
npx playwright test validation.feature
npx playwright test responsive.feature
```

### Running Manual Tests

#### Full Manual Regression
1. Execute all MEDIUM priority scenarios: ~2-3 hours
2. Execute all LOW priority scenarios: ~1 hour
3. Total time: ~3-4 hours

#### Targeted Manual Testing
- Focus on @regression tagged scenarios
- Skip @low-priority unless release testing
- Prioritize @accessibility and @responsive for cross-device validation

---

## Test Reporting

### Automated Test Reports
- **Location**: `Documents/test-cases/quote-genie/test-results/`
- **Format**: HTML report with screenshots
- **Frequency**: After each automated run

### Manual Test Reports
- **Template**: Use test-report-template.md
- **Include**: Screenshots, console logs, test data
- **Frequency**: After each manual test cycle

---

## Priority-Driven Automation Strategy

### Why Only HIGH Priority is Automated?

1. **Business Critical**: HIGH priority tests cover core functionality
2. **ROI Focused**: 48% automation coverage with maximum business value
3. **Resource Efficient**: Avoid automating low-value tests
4. **Maintenance**: Fewer tests = easier maintenance

### Automation Decision Matrix

| Priority | Automate? | Rationale |
|----------|-----------|-----------|
| HIGH | ✅ YES | Critical to business, must work reliably |
| MEDIUM | ❌ NO | Manual testing sufficient, visual validation often needed |
| LOW | ❌ NO | Edge cases, not worth automation investment |

---

## Test Coverage by Requirement

| Requirement | Scenarios | HIGH | MEDIUM | LOW | Automated |
|-------------|-----------|------|--------|-----|-----------|
| FR-1: Search | 10 | 4 | 4 | 2 | 4 (40%) |
| FR-2: Display | 8 | 3 | 3 | 2 | 3 (37.5%) |
| FR-3: Copy | 8 | 3 | 3 | 2 | 3 (37.5%) |
| FR-4: Random | 8 | 3 | 4 | 1 | 3 (37.5%) |
| FR-5: Validation | 9 | 4 | 4 | 1 | 4 (44%) |
| FR-6: Responsive | 11 | 3 | 5 | 3 | 3 (27%) |
| **Total** | **52** | **25** | **19** | **8** | **25 (48%)** |

---

## Next Steps

### Immediate Actions
1. ✅ Manual test cases created with priorities
2. ✅ Traceability matrix completed
3. ⏳ **Next**: Implement automated tests for 25 HIGH priority scenarios
4. ⏳ Execute manual test cycle for MEDIUM priority scenarios

### Automation Implementation Plan
1. Set up Playwright test framework
2. Create page objects for QuoteGenie
3. Implement 25 automated tests following @high-priority @automate tags
4. Set up CI/CD integration for automated test execution
5. Create test execution reports

### Long-term Maintenance
- Review priorities quarterly
- Re-evaluate automation decisions based on:
  - Production incidents
  - Usage analytics
  - Business priority changes
- Update test cases as requirements evolve

---

## Related Documents

- [Test Traceability Matrix](./test-traceability-matrix.md)
- [Requirements Document](../../requirements/quote-genie/requirements.md)
- [Test Execution Report Template](./test-results/test-report-template.md)
- [Fallback Quotes Test Report](./test-results/fallback-quotes-test-report.md)

---

**Legend**:
- ✅ = HIGH priority, automated
- 📝 = MEDIUM/LOW priority, manual testing
- @automate = Tagged for automation
- @smoke = Critical smoke test

---

**Document Created**: May 14, 2026  
**Last Updated**: May 14, 2026  
**Next Review**: Quarterly (August 2026)
