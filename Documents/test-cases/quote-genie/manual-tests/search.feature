Feature: Keyword-Based Quote Search (FR-1)
  As a user seeking inspiration
  I want to search for quotes by entering keywords
  So that I can quickly find relevant inspirational content

  Background:
    Given I am on the QuoteGenie homepage
    And the application has loaded successfully

  @smoke @high-priority @automate
  Scenario: Search with valid single keyword
    # Priority: HIGH - Core business functionality
    # Automation: YES
    # Rationale: Primary feature, frequently used, critical to app value
    Given I am on the QuoteGenie homepage
    When I enter "happiness" in the search box
    And I click the Search button
    Then I should see loading indicator
    And I should see between 1 and 10 quotes displayed
    And each quote should contain relevant content
    And each quote should display author name
    And the results should appear within 1 second

  @smoke @high-priority @automate
  Scenario: Search results display correctly
    # Priority: HIGH - Core display functionality
    # Automation: YES
    # Rationale: Critical to user experience, validates core feature works end-to-end
    Given I am on the QuoteGenie homepage
    When I enter "success" in the search box
    And I click the Search button
    Then quotes should be displayed as individual cards
    And each quote card should have clear separation
    And quote text should be properly formatted
    And author attribution should be visible

  @regression @high-priority @automate
  Scenario: Search with case-insensitive keyword
    # Priority: HIGH - Important data handling
    # Automation: YES
    # Rationale: Common user behavior, ensures search robustness
    Given I am on the QuoteGenie homepage
    When I enter "INSPIRATION" in the search box
    And I click the Search button
    Then I should see quotes related to inspiration
    When I clear the search box
    And I enter "inspiration" in lowercase
    And I click the Search button
    Then I should see similar quote results

  @regression @medium-priority
  Scenario: Search with keyword containing spaces
    # Priority: MEDIUM - Edge case handling
    # Automation: NO
    # Rationale: Less common, manual testing sufficient
    Given I am on the QuoteGenie homepage
    When I enter "  motivation  " with leading and trailing spaces
    And I click the Search button
    Then the system should trim whitespace
    And I should see quotes about motivation

  @regression @medium-priority
  Scenario: Search with partial keyword matching
    # Priority: MEDIUM - Nice-to-have feature
    # Automation: NO
    # Rationale: Secondary functionality, API-dependent behavior
    Given I am on the QuoteGenie homepage
    When I enter "happ" as a partial keyword
    And I click the Search button
    Then I should see quotes containing "happiness" or "happy"

  @negative @high-priority @automate
  Scenario: Search with no results found
    # Priority: HIGH - Error handling is critical
    # Automation: YES
    # Rationale: Prevents poor UX, ensures graceful failure
    Given I am on the QuoteGenie homepage
    When I enter "xyzabc123nonexistent" in the search box
    And I click the Search button
    Then I should see a friendly "No quotes found" message
    And the message should suggest trying different keywords
    And no quote cards should be displayed

  @performance @medium-priority
  Scenario: Search displays loading indicator
    # Priority: MEDIUM - UX enhancement
    # Automation: NO
    # Rationale: Visual feedback, difficult to automate timing
    Given I am on the QuoteGenie homepage
    When I enter "wisdom" in the search box
    And I click the Search button
    Then I should see a loading indicator immediately
    And the loading indicator should disappear when results load
    And results should appear within 1 second

  @regression @low-priority
  Scenario: Multiple consecutive searches
    # Priority: LOW - Edge case
    # Automation: NO
    # Rationale: Uncommon behavior, low business impact
    Given I am on the QuoteGenie homepage
    When I search for "love"
    And I wait for results to display
    And I search for "peace" immediately after
    Then the previous results should be cleared
    And new results for "peace" should display
    And no duplicate quotes should appear

  @edge-case @low-priority
  Scenario: Search with special characters
    # Priority: LOW - Rare occurrence
    # Automation: NO
    # Rationale: API handles this, low frequency
    Given I am on the QuoteGenie homepage
    When I enter "@#$%^&*" in the search box
    And I click the Search button
    Then the system should handle it gracefully
    And either display results or show "No quotes found" message

  @accessibility @medium-priority
  Scenario: Search with keyboard navigation
    # Priority: MEDIUM - Accessibility requirement
    # Automation: NO
    # Rationale: Important but manual testing more effective
    Given I am on the QuoteGenie homepage
    When I use Tab key to navigate to search box
    And I type "courage" using keyboard
    And I press Enter key
    Then search should execute
    And results should display
    And I can navigate through results using Tab key
