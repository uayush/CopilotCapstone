Feature: Quote Display (FR-2)
  As a user
  I want to see quotes with proper formatting and author attribution
  So that I can read and appreciate inspirational content

  Background:
    Given I am on the QuoteGenie homepage
    And I have performed a search that returns results

  @smoke @high-priority @automate
  Scenario: Quotes display with author attribution
    # Priority: HIGH - Core display requirement
    # Automation: YES
    # Rationale: Critical to content presentation, must always work
    Given search results are returned
    When quotes are displayed
    Then each quote should show the quote text
    And each quote should show the author name
    And author name should be clearly distinguishable from quote text

  @smoke @high-priority @automate
  Scenario: Multiple quotes displayed as individual cards
    # Priority: HIGH - Core layout functionality
    # Automation: YES
    # Rationale: Essential for good UX, frequently viewed
    Given search returns 5 quotes
    When results are displayed
    Then each quote should be in a separate card or block
    And cards should have clear visual separation
    And cards should be easy to distinguish from each other

  @regression @medium-priority
  Scenario: Long quote text displays properly
    # Priority: MEDIUM - Content formatting
    # Automation: NO
    # Rationale: Content-dependent, visual validation better manual
    Given a quote with more than 200 characters is returned
    When the quote is displayed
    Then the text should be readable and not truncated
    And the text should wrap properly within the card
    And no horizontal scrolling should be required

  @negative @high-priority @automate
  Scenario: No results message displayed when no quotes found
    # Priority: HIGH - Error state handling
    # Automation: YES
    # Rationale: Critical UX, prevents confusion
    Given I perform a search with no matching quotes
    When the search completes
    Then a friendly "No quotes found" message should display
    And the message should be prominently visible
    And no empty quote cards should be shown

  @regression @medium-priority
  Scenario: Results remain readable when scrolling
    # Priority: MEDIUM - Layout stability
    # Automation: NO
    # Rationale: Visual test, browser-dependent
    Given search returns 10 quotes
    When results are displayed
    And I scroll down the page
    Then the layout should remain clean
    And quotes should remain readable
    And no content overlap should occur

  @ui @low-priority
  Scenario: Quote cards have consistent styling
    # Priority: LOW - Visual polish
    # Automation: NO
    # Rationale: Aesthetic concern, low business impact
    Given multiple quotes are displayed
    When I review the quote cards
    Then all cards should have consistent padding
    And all cards should have consistent fonts
    And all cards should have consistent colors

  @edge-case @low-priority
  Scenario: Quote with special Unicode characters displays correctly
    # Priority: LOW - Rare edge case
    # Automation: NO
    # Rationale: Content-dependent, rare occurrence
    Given a quote contains special Unicode characters (emoji, symbols)
    When the quote is displayed
    Then special characters should render correctly
    And the layout should not be affected

  @responsive @medium-priority
  Scenario: Quotes display properly on different screen sizes
    # Priority: MEDIUM - Responsive design
    # Automation: NO
    # Rationale: Important but needs visual verification
    Given search results are displayed
    When I resize the browser window
    Then quote cards should adapt to available width
    And text should remain readable
    And no content should be cut off
