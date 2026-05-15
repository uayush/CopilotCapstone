# Verification Agent

**Role**: Senior Test Engineer  
**Version**: 1.0.0  
**Created**: May 13, 2026

## Overview

The Verification Agent is a specialized testing agent that acts as a senior test engineer with expertise in:
- **Gherkin BDD**: Writing executable test cases in Given-When-Then format
- **Playwright Automation**: Browser automation for E2E testing
- **Integration Testing**: API and component integration verification
- **Test Reporting**: Comprehensive test execution reports with metrics

## Capabilities

### 1. **Manual Test Case Generation**
Generates comprehensive test cases in Gherkin format from requirements documents.

**Output**: `.feature` files with scenarios covering:
- Happy paths
- Edge cases
- Negative scenarios
- Boundary conditions

### 2. **Integration Test Development**
Writes Playwright-based integration tests following best practices:
- Page Object Model pattern
- Reusable test utilities
- AAA pattern (Arrange, Act, Assert)
- Proper error handling

### 3. **Test Execution with Playwright MCP**
Executes tests using Playwright browser automation:
- Opens browser and navigates to application
- Performs user interactions (click, type, navigate)
- Captures screenshots and logs
- Handles failures gracefully
- Supports parallel execution

### 4. **Test Reporting**
Generates comprehensive test execution reports including:
- Pass/fail statistics
- Requirements traceability matrix
- Detailed failure diagnostics
- Screenshots and logs
- Performance metrics
- Actionable recommendations

## Usage

### Quick Start

**Full Verification Cycle:**
```
@verification_agent Execute complete verification cycle for QuoteGenie
```

This will:
1. Generate Gherkin test cases
2. Write integration tests
3. Execute tests with Playwright
4. Generate test execution report

### Individual Tasks

**Generate Test Cases Only:**
```
@verification_agent Generate manual test cases for QuoteGenie from Documents/requirements/quote-genie/requirements.md
```

**Write Integration Tests Only:**
```
@verification_agent Write Playwright integration tests for QuoteGenie
```

**Execute Tests Only:**
```
@verification_agent Run integration tests for QuoteGenie at file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html
```

**Generate Report Only:**
```
@verification_agent Generate test execution report for the last test run
```

## Input Requirements

### For Test Case Generation:
- Requirements document path (e.g., `Documents/requirements/{project}/requirements.md`)
- Project name
- JIRA story ID (optional)

### For Test Execution:
- Application URL or local file path
- Requirements document (for verification)
- Test cases (manual or automated)

## Output Structure

All verification artifacts are organized as:

```
Documents/test-cases/{project}/
├── manual-tests/
│   ├── search.feature          # Gherkin test scenarios
│   ├── navigation.feature
│   ├── test-suite.md           # Index of all test cases
│   └── traceability-matrix.md  # Requirements mapping
├── integration-tests/
│   ├── config/
│   │   └── test-config.js
│   ├── pages/
│   │   ├── HomePage.js         # Page Object Models
│   │   └── ResultsPage.js
│   ├── tests/
│   │   ├── search.test.js      # Integration tests
│   │   └── navigation.test.js
│   ├── utils/
│   │   └── helpers.js
│   └── test-runner.js
├── test-results/
│   ├── screenshots/
│   │   ├── tc-001-01-initial.png
│   │   └── tc-001-02-results.png
│   ├── execution-{timestamp}.log
│   └── test-execution-report.md
└── README.md
```

## Test Report Format

The test execution report includes:

### Executive Summary
- Overall status (PASS/FAIL)
- Pass rate percentage
- Execution time
- Critical failures count

### Test Results Summary
- Table of all test cases with status
- Duration and notes for each test

### Detailed Test Results
- Step-by-step execution details
- Assertions and verifications
- Screenshots at key points
- Failure diagnostics

### Requirements Coverage
- Traceability matrix
- Coverage percentage per requirement
- Pass rate by requirement

### Defects Found
- Severity and priority
- Steps to reproduce
- Expected vs actual results
- Recommendations

### Performance Observations
- Page load times
- Response times
- Bundle sizes

### Recommendations
- High/medium/low priority items
- Actionable next steps

## Gherkin Test Format

```gherkin
Feature: Quote Search Functionality
  As a user seeking inspiration
  I want to search for quotes by keyword
  So that I can find relevant inspirational content

  Background:
    Given the user is on the QuoteGenie homepage
    And the application has loaded successfully

  @smoke @critical
  Scenario: Search for quotes with valid keyword
    Given the user sees the search input field
    When the user enters "happiness" in the search field
    And the user clicks the search button
    Then the loading indicator appears
    And the search results display within 2 seconds
    And at least 1 quote is displayed
    And each quote shows the quote text and author name

  @regression @negative
  Scenario: Search with empty input
    Given the user is on the search page
    When the user clicks the search button without entering text
    Then an error message "Please enter a keyword" is displayed
    And no search results are shown

  @regression @edge-case
  Scenario Outline: Search with special characters
    Given the user is on the search page
    When the user enters "<input>" in the search field
    And the user clicks the search button
    Then the system handles the input gracefully
    And appropriate results or messages are displayed
    
    Examples:
      | input    | expected_behavior |
      | @#$%     | No results found  |
      | "hello"  | Search executed   |
      | 123      | Search executed   |
```

## Best Practices

### Test Case Writing
✅ Use business language, not technical jargon  
✅ Keep scenarios independent  
✅ Tag appropriately (@smoke, @regression, @critical)  
✅ Focus on behavior, not implementation  

### Integration Testing
✅ Implement Page Object Model pattern  
✅ Use explicit waits (waitForSelector)  
✅ Take screenshots on failures  
✅ Handle timeouts gracefully  
✅ Clean up test data after tests  

### Test Execution
✅ Run smoke tests first  
✅ Capture detailed logs  
✅ Take screenshots at key steps  
✅ Document failures thoroughly  
✅ Verify requirements coverage  

## Tools Used

### Playwright MCP Tools:
- `open_browser_page` - Open browser instance
- `navigate_page` - Navigate to URLs
- `run_playwright_code` - Execute Playwright code
- `read_page` - Get page snapshot
- `screenshot_page` - Capture screenshots
- `mcp_microsoft_pla_browser_click` - Click elements
- `mcp_microsoft_pla_browser_type` - Type text
- `mcp_microsoft_pla_browser_evaluate` - Evaluate JavaScript

## Integration with SDLC

The Verification Agent fits into the SDLC workflow after code review:

1. **Requirements** → Requirements Agent
2. **Architecture** → Architecture Agent
3. **Design Review** → Design Review Agent
4. **Implementation** → Development Agent
5. **Code Review** → Code Review Agent
6. **Testing** → **Verification Agent** ← You are here
7. **Deployment** → Deploy Agent (planned)

## Quality Metrics

The agent tracks and reports:
- **Test Coverage**: % of requirements with test cases
- **Pass Rate**: % of tests passing
- **Defect Density**: Defects per requirement
- **Execution Time**: Average test duration
- **Automation Rate**: % of automated tests

## Examples

### Example 1: Full Verification for QuoteGenie
```
@verification_agent Execute complete verification cycle for QuoteGenie:
1. Generate Gherkin test cases from requirements
2. Write integration tests with Playwright
3. Execute tests using browser automation
4. Generate comprehensive test report
```

### Example 2: Generate Test Cases Only
```
@verification_agent Generate manual test cases in Gherkin format for the QuoteGenie application. Read requirements from Documents/requirements/quote-genie/requirements.md and create comprehensive test scenarios covering all 6 functional requirements.
```

### Example 3: Execute Existing Tests
```
@verification_agent Execute the integration tests for QuoteGenie. Open the application at file:///c:/Users/ayush_utreja/Documents/QuoteGenie/index.html and run all test scenarios, capturing screenshots and generating a detailed test report.
```

## Troubleshooting

### Common Issues

**Issue**: Browser fails to open  
**Solution**: Verify URL format, check if file exists, try absolute path

**Issue**: Element not found during test  
**Solution**: Add explicit waits, verify selectors, check if page loaded

**Issue**: Test timeout  
**Solution**: Increase timeout value, check network, verify API availability

**Issue**: Screenshot capture fails  
**Solution**: Ensure output directory exists, check file permissions

## Support

For detailed documentation, see:
- [SDLC Overview](../../Documents/SDLC-Overview.md)
- [Agent Configuration](./.agent.md)
- [Quick Start](../../Documents/QUICK-START.md)

## Version History

**v1.0.0** (May 13, 2026)
- Initial release
- Gherkin test case generation
- Playwright integration tests
- Automated test execution with MCP
- Comprehensive test reporting
- Requirements traceability

---

**Ready to verify your application!**

Invoke the agent with: `@verification_agent {your testing request}`
