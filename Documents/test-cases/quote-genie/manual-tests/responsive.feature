Feature: Responsive Design (FR-6)
  As a user
  I want the application to work on any device
  So that I can access quotes from desktop, tablet, or mobile

  Background:
    Given I am accessing the QuoteGenie application

  @smoke @high-priority @automate
  Scenario: Application loads on mobile viewport (< 768px)
    # Priority: HIGH - Mobile-first requirement
    # Automation: YES
    # Rationale: Critical for mobile users, must work correctly
    Given I resize the browser to 375px width (mobile)
    When the page loads
    Then the layout should adapt to small screen
    And all content should be visible without horizontal scrolling
    And the search box should be full-width or appropriately sized
    And buttons should be touch-friendly (min 44x44px)

  @smoke @high-priority @automate
  Scenario: Application loads on tablet viewport (768-1024px)
    # Priority: HIGH - Tablet support
    # Automation: YES
    # Rationale: Significant user segment, must work properly
    Given I resize the browser to 768px width (tablet)
    When the page loads
    Then the layout should be optimized for medium screen
    And content should be readable
    And quote cards should display in appropriate columns

  @regression @medium-priority
  Scenario: Application loads on desktop viewport (> 1024px)
    # Priority: MEDIUM - Desktop is standard
    # Automation: NO
    # Rationale: Primary development environment, well-tested
    Given I resize the browser to 1920px width (desktop)
    When the page loads
    Then the full layout should be displayed
    And content should be centered or properly aligned
    And quote cards should display in optimal grid layout

  @regression @medium-priority
  Scenario: Layout adapts when rotating mobile device
    # Priority: MEDIUM - Device orientation
    # Automation: NO
    # Rationale: Secondary interaction, visual validation better
    Given I am on a mobile device in portrait mode
    When I rotate the device to landscape mode
    Then the layout should adapt smoothly
    And no content should be cut off
    And horizontal scrolling should not be required

  @regression @high-priority @automate
  Scenario: Touch targets are appropriately sized on mobile
    # Priority: HIGH - Mobile usability
    # Automation: YES
    # Rationale: Critical for touch devices, prevents mis-taps
    Given I am viewing on mobile viewport (< 768px)
    When the page loads
    Then all buttons should be at least 44x44 pixels
    And the search button should be easily tappable
    And the "Random Quote" button should be easily tappable
    And copy buttons should be touch-friendly

  @regression @medium-priority
  Scenario: Quote cards stack vertically on mobile
    # Priority: MEDIUM - Layout behavior
    # Automation: NO
    # Rationale: Visual layout, needs manual verification
    Given I search for quotes on mobile viewport
    When results are displayed
    Then quote cards should stack in a single column
    And each card should be full-width
    And adequate spacing should exist between cards

  @responsive @medium-priority
  Scenario: Search input responsive on different screens
    # Priority: MEDIUM - Input field behavior
    # Automation: NO
    # Rationale: Visual element, manual testing effective
    Given I view the application on various screen sizes
    When I observe the search input field
    Then it should be appropriately sized for each viewport
    And it should remain usable and visible
    And placeholder text should not be cut off

  @edge-case @low-priority
  Scenario: Very small viewport handling (320px)
    # Priority: LOW - Extreme edge case
    # Automation: NO
    # Rationale: Rare device size, graceful degradation acceptable
    Given I resize the browser to 320px width
    When the page loads
    Then the layout should handle the small width gracefully
    And core functionality should remain accessible
    And text should remain readable (may require zoom)

  @performance @low-priority
  Scenario: Responsive layout transitions are smooth
    # Priority: LOW - Visual polish
    # Automation: NO
    # Rationale: Aesthetic concern, low business impact
    Given the application is loaded
    When I resize the browser window
    Then layout transitions should be smooth
    And no jarring jumps or flickers should occur
    And content should reflow naturally

  @accessibility @medium-priority
  Scenario: Responsive design maintains accessibility
    # Priority: MEDIUM - Accessibility across devices
    # Automation: NO
    # Rationale: Important but requires specialized testing
    Given I am on mobile viewport
    When I navigate using touch gestures
    Then all interactive elements should be reachable
    And keyboard navigation should work on tablet
    And screen reader compatibility should be maintained

  @browser-compat @low-priority
  Scenario: Responsive design works across browsers
    # Priority: LOW - Cross-browser compatibility
    # Automation: NO
    # Rationale: Browser testing, not automated
    Given I access the application on Chrome/Firefox/Safari
    When I resize the viewport
    Then responsive behavior should be consistent
    And no browser-specific layout issues should occur
