Feature: Input Validation (FR-5)
  As a user
  I want the system to validate my input
  So that I get helpful feedback and avoid errors

  Background:
    Given I am on the QuoteGenie homepage

  @smoke @high-priority @automate
  Scenario: Empty search shows error message
    # Priority: HIGH - Critical validation
    # Automation: YES
    # Rationale: Prevents confusion, ensures good UX
    Given the search box is empty
    When I click the Search button
    Then I should see an error message "Please enter a keyword"
    And the error message should be prominently displayed
    And no search should be executed
    And no loading indicator should appear

  @regression @high-priority @automate
  Scenario: Search with only spaces treated as empty
    # Priority: HIGH - Input sanitization
    # Automation: YES
    # Rationale: Common user mistake, must handle correctly
    Given I enter "   " (only spaces) in the search box
    When I click the Search button
    Then the system should treat it as empty input
    And I should see "Please enter a keyword" error
    And no search should be executed

  @regression @medium-priority
  Scenario: Special characters allowed in search
    # Priority: MEDIUM - Input flexibility
    # Automation: NO
    # Rationale: API-dependent behavior, rare occurrence
    Given I enter "@#$%" in the search box
    When I click the Search button
    Then the search should execute
    And either results or "no quotes found" should display
    And no validation error should prevent the search

  @negative @high-priority @automate
  Scenario: Very long input truncated with warning
    # Priority: HIGH - Data integrity and UX
    # Automation: YES
    # Rationale: Prevents API errors, protects against abuse
    Given I enter a text string longer than 100 characters
    When I click the Search button
    Then the input should be truncated to 100 characters
    And a warning message should display
    And the search should execute with truncated text

  @regression @medium-priority
  Scenario: Error message dismissible
    # Priority: MEDIUM - UX polish
    # Automation: NO
    # Rationale: Secondary interaction, visual validation better
    Given an error message is displayed
    When I click the close/dismiss button on the error
    Then the error message should disappear
    And I should be able to try a new search

  @regression @medium-priority
  Scenario: Error clears when valid input entered
    # Priority: MEDIUM - Dynamic validation
    # Automation: NO
    # Rationale: Secondary behavior, less critical
    Given I have an error message displayed for empty search
    When I enter a valid keyword "wisdom"
    And I click the Search button
    Then the error message should disappear
    And the search should execute successfully

  @edge-case @low-priority
  Scenario: Paste text into search box validates correctly
    # Priority: LOW - Input method variation
    # Automation: NO
    # Rationale: Rare workflow, same validation applies
    Given I have copied text to clipboard
    When I paste the text into the search box
    And I click the Search button
    Then the same validation rules should apply
    And the search should execute if input is valid

  @accessibility @medium-priority
  Scenario: Error message accessible to screen readers
    # Priority: MEDIUM - Accessibility
    # Automation: NO
    # Rationale: Accessibility important but needs specialized testing
    Given validation error occurs
    When the error message displays
    Then the error should have proper ARIA attributes
    And screen readers should announce the error
    And the error should have sufficient color contrast

  @performance @low-priority
  Scenario: Client-side validation provides immediate feedback
    # Priority: LOW - Performance optimization
    # Automation: NO
    # Rationale: Nice-to-have, not critical
    Given I submit empty search
    When validation error occurs
    Then the error should display immediately
    And no API call should be made
    And validation should happen within 100ms
