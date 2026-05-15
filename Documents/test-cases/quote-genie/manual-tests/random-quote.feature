Feature: Random Quote Feature (FR-4)
  As a user
  I want to get random quotes without searching
  So that I can discover unexpected inspiration

  Background:
    Given I am on the QuoteGenie homepage

  @smoke @high-priority @automate
  Scenario: Random quote button displays a quote
    # Priority: HIGH - Core feature functionality
    # Automation: YES
    # Rationale: Key feature, must work reliably
    Given I see the "Random Quote" button
    When I click the "Random Quote" button
    Then a random quote should be displayed
    And the quote should have an author
    And the quote should be in the same format as search results

  @smoke @high-priority @automate
  Scenario: Random quote shows loading indicator
    # Priority: HIGH - UX feedback
    # Automation: YES
    # Rationale: Critical for perceived performance
    Given I am on the homepage
    When I click the "Random Quote" button
    Then a loading indicator should appear immediately
    And the loading indicator should disappear when quote loads
    And the quote should display within 2 seconds

  @regression @medium-priority
  Scenario: Clicking random quote multiple times gives different quotes
    # Priority: MEDIUM - Feature behavior
    # Automation: NO
    # Rationale: Randomness difficult to test, visual verification better
    Given a random quote is displayed
    When I click the "Random Quote" button again
    Then a new random quote should appear
    And it should likely be different from the previous quote
    And the previous quote should be replaced

  @regression @medium-priority
  Scenario: Random quote clears previous search results
    # Priority: MEDIUM - State management
    # Automation: NO
    # Rationale: Secondary behavior, manual testing sufficient
    Given I have performed a search showing multiple quotes
    When I click the "Random Quote" button
    Then the search results should be cleared
    And only one random quote should be displayed

  @negative @high-priority @automate
  Scenario: Random quote handles API failure gracefully
    # Priority: HIGH - Error handling
    # Automation: YES
    # Rationale: Must handle failures without crashing
    Given the random quote API is unavailable
    When I click the "Random Quote" button
    Then an error message should display
    And the message should indicate the service is unavailable
    And the application should remain functional

  @performance @medium-priority
  Scenario: Random quote loads within acceptable time
    # Priority: MEDIUM - Performance requirement
    # Automation: NO
    # Rationale: Network-dependent, visual validation better
    Given I am on the homepage
    When I click the "Random Quote" button
    Then the quote should load within 2 seconds
    And no timeout error should occur

  @edge-case @low-priority
  Scenario: Random quote button accessible when page loads
    # Priority: LOW - Initial state
    # Automation: NO
    # Rationale: Basic functionality check, low risk
    Given I just loaded the homepage
    When the page finishes loading
    Then the "Random Quote" button should be clickable
    And the button should not be disabled

  @accessibility @medium-priority
  Scenario: Random quote button accessible via keyboard
    # Priority: MEDIUM - Accessibility
    # Automation: NO
    # Rationale: Accessibility important but manual testing effective
    Given I am on the homepage
    When I use Tab key to navigate to "Random Quote" button
    And I press Enter key
    Then a random quote should be displayed
    And the quote should have proper focus management
