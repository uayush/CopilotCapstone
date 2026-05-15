Feature: Copy Quote to Clipboard (FR-3)
  As a user
  I want to copy quotes to my clipboard
  So that I can easily share them elsewhere

  Background:
    Given I am on the QuoteGenie homepage
    And quotes are displayed from a search

  @smoke @high-priority @automate
  Scenario: Copy quote with copy button click
    # Priority: HIGH - Key feature for sharing
    # Automation: YES
    # Rationale: Important user action, frequently used
    Given a quote is displayed on the page
    When I click the copy button for that quote
    Then the quote text and author should be copied to clipboard
    And the format should be: "Quote text" - Author Name
    And I should see a visual confirmation message

  @smoke @high-priority @automate
  Scenario: Copy button provides visual feedback
    # Priority: HIGH - UX feedback is critical
    # Automation: YES
    # Rationale: Prevents user confusion, confirms action
    Given a quote with a copy button is displayed
    When I click the copy button
    Then the button text should change to "Copied!" or similar
    And the visual feedback should display for at least 1 second
    And the button should return to original state after 2 seconds

  @regression @medium-priority
  Scenario: Copied quote format is correct
    # Priority: MEDIUM - Data formatting
    # Automation: NO
    # Rationale: One-time verification, clipboard testing complex
    Given I have clicked copy on a quote
    When I paste the content into a text editor
    Then the format should be: "{quote text}" - {Author Name}
    And the quote text should be in quotes
    And the author should be preceded by a dash

  @negative @high-priority @automate
  Scenario: Copy failure shows error message
    # Priority: HIGH - Error handling
    # Automation: YES
    # Rationale: Must handle browser security restrictions gracefully
    Given clipboard API is unavailable or blocked
    When I click the copy button
    Then an error message should display
    And the message should indicate the copy failed
    And the message should suggest manual copy as alternative

  @regression @medium-priority
  Scenario: Multiple consecutive copy actions
    # Priority: MEDIUM - Sequential operations
    # Automation: NO
    # Rationale: Edge case, low frequency
    Given multiple quotes are displayed
    When I click copy on the first quote
    And I wait for confirmation
    And I click copy on the second quote
    Then the second quote should be in clipboard
    And the first quote should be replaced
    And both copy actions should show visual feedback

  @accessibility @medium-priority
  Scenario: Copy button accessible via keyboard
    # Priority: MEDIUM - Accessibility requirement
    # Automation: NO
    # Rationale: Accessibility important but manual testing better
    Given quotes are displayed
    When I navigate to a copy button using Tab key
    And I press Enter or Space key
    Then the quote should be copied
    And visual feedback should display
    And focus should remain on the button

  @edge-case @low-priority
  Scenario: Copy very long quote
    # Priority: LOW - Content edge case
    # Automation: NO
    # Rationale: Rare occurrence, clipboard handles it
    Given a quote with more than 500 characters is displayed
    When I click the copy button
    Then the entire quote should be copied
    And no truncation should occur
    And the format should remain correct

  @browser-compat @low-priority
  Scenario: Copy works in different browsers
    # Priority: LOW - Compatibility check
    # Automation: NO
    # Rationale: Browser testing, not automated
    Given I am using Chrome/Firefox/Safari/Edge
    When I click the copy button
    Then the clipboard API should work correctly
    And visual feedback should display properly
