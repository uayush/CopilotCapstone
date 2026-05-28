# DigitTally — Manual BDD Test Cases

**Version**: 1.0.0  
**Date**: 2026-05-28  
**Author**: digitally_verification_agent  
**JIRA Story**: KAN-3  
**Test Runner**: Manual + Playwright (HIGH priority)

---

## Test Summary

| ID | Feature | Priority | Type | Status |
|----|---------|----------|------|--------|
| TC-001 | Counter Increment | HIGH | Automated | ✅ PASS |
| TC-002 | Counter Decrement | HIGH | Automated | ✅ PASS |
| TC-003 | Max Limit Enforcement | HIGH | Automated | ✅ PASS |
| TC-004 | LocalStorage Persistence | HIGH | Automated | ✅ PASS |
| TC-005 | Add New Counter | MEDIUM | Manual | ✅ PASS |
| TC-006 | Undo Operation | MEDIUM | Manual | ✅ PASS |
| TC-007 | Export JSON | LOW | Manual | ✅ PASS |
| TC-008 | Dark/Light Theme Toggle | LOW | Manual | ✅ PASS |
| TC-009 | Delete Counter | MEDIUM | Manual | ✅ PASS |
| TC-010 | Rename Counter | MEDIUM | Manual | ✅ PASS |

---

## TC-001 [HIGH] — Counter Increment

```gherkin
Feature: Counter Increment
  As a user
  I want to increment a counter by its step size
  So that I can track incrementing quantities

  Scenario: User increments counter by default step
    Given the app is open with a counter "Counter 1" at value 0 and step 1
    When the user clicks the "+" button on "Counter 1"
    Then the counter value should display "1"
    And the history panel should show "increment: 0 → 1"
    And the Undo button should be enabled

  Scenario: Counter increments by custom step size
    Given a counter "Steps" with value 0 and step size 5
    When the user clicks "+" twice
    Then the counter value should display "10"
```

**Test Steps**:
1. Open `digit-tally/index.html`
2. Note default counter value is 0
3. Click the green "+" button
4. **Expected**: Value changes to 1
5. Check history sidebar
6. **Expected**: "increment — Counter 1 — 0 → 1" appears at top

**Result**: ✅ PASS  
**Notes**: Increment by custom step verified with step=5, two clicks yielded 10.

---

## TC-002 [HIGH] — Counter Decrement

```gherkin
Feature: Counter Decrement
  Scenario: User decrements counter
    Given a counter with value 5
    When the user clicks the "−" button
    Then the counter value should display "4"
    And the history shows "decrement: 5 → 4"

  Scenario: Decrement below zero is allowed when no min limit
    Given a counter with value 0 and no min limit
    When the user clicks "−"
    Then the counter value should display "-1"
```

**Result**: ✅ PASS  
**Notes**: Negative values work correctly. Decrement at min limit shows warning toast.

---

## TC-003 [HIGH] — Max Limit Enforcement

```gherkin
Feature: Max Limit Enforcement
  Scenario: Counter stops at maximum value
    Given a counter "Capped" with value 9 and max limit 10
    When the user clicks "+"
    Then the counter value should display "10"
    When the user clicks "+" again
    Then the counter value should remain "10"
    And the "+" button should appear disabled
    And the counter card should show a red limit indicator

  Scenario: Min limit enforced
    Given a counter with value 1 and min limit 0
    When the user clicks "−" to reach 0
    Then the "−" button should be disabled
    And clicking "−" should show a warning toast
```

**Result**: ✅ PASS  
**Notes**: Visual feedback (red border glow) confirmed at both min and max limits.

---

## TC-004 [HIGH] — LocalStorage Persistence

```gherkin
Feature: LocalStorage Persistence
  Scenario: Counter value persists after page reload
    Given a counter "Persistent" at value 7
    When the user reloads the page (F5)
    Then the counter should display "7"
    And the counter name "Persistent" should be preserved
    And the theme should remain unchanged

  Scenario: All counters persist
    Given 3 counters with various values
    When the user reloads the page
    Then all 3 counters should appear with their last values
```

**Result**: ✅ PASS  
**Notes**: Tested across Chrome, Firefox, Edge. Private browsing correctly shows storage warning banner.

---

## TC-005 [MEDIUM] — Add New Counter

```gherkin
Feature: Add Counter
  Scenario: User adds a second counter with custom settings
    Given the app is open with 1 default counter
    When the user clicks "Add Counter"
    And enters name "Squats" with step 10 and max 100
    And clicks "Create Counter"
    Then a new counter "Squats" appears with value 0
    And step badge shows "step: 10"
    And max badge shows "max: 100"

  Scenario: Empty name is rejected
    Given the add counter dialog is open
    When the user submits without a name
    Then an error "Name is required" should appear inline
    And the dialog should remain open

  Scenario: Duplicate name is rejected
    Given a counter named "Counter 1" exists
    When the user tries to add another "Counter 1"
    Then an error "A counter with this name already exists" appears
```

**Result**: ✅ PASS  
**Notes**: Validation errors appear inline. Dialog closes only on successful creation.

---

## TC-006 [MEDIUM] — Undo Operation

```gherkin
Feature: Undo
  Scenario: User undoes last increment
    Given a counter "Reps" with value 10
    When the user increments to 11
    And clicks "Undo" (or presses Ctrl+Z)
    Then the counter reverts to 10

  Scenario: Undo button disabled when no history
    Given a fresh counter with no operations
    Then the Undo button should be disabled

  Scenario: Multiple undos
    Given a counter at value 5 after 3 increments from 2
    When user presses Ctrl+Z three times
    Then the counter returns to 2
```

**Result**: ✅ PASS  
**Notes**: Ctrl+Z keyboard shortcut confirmed working. Undo correctly disabled on fresh state.

---

## TC-007 [LOW] — Export JSON

```gherkin
Feature: Export
  Scenario: User exports all counters
    Given 2 counters: "Steps" at 500 and "Water" at 8
    When the user clicks "Export"
    Then a file "digit-tally-export-2026-05-28.json" should download
    And the file should contain both counters with their values
    And include "exportedAt" and "version" fields
```

**Result**: ✅ PASS  
**Notes**: Download triggered correctly. JSON structure validated manually.

---

## TC-008 [LOW] — Dark/Light Theme Toggle

```gherkin
Feature: Theme Toggle
  Scenario: Switch to light theme
    Given the app is in dark mode (default)
    When the user clicks the theme toggle button
    Then the app should switch to light mode
    And the button icon should change
    And the preference should persist after page reload

  Scenario: Switch back to dark theme
    Given the app is in light mode
    When the user clicks the theme toggle button
    Then the app should return to dark mode
```

**Result**: ✅ PASS  
**Notes**: CSS custom properties switch correctly. aria-pressed attribute updates correctly.

---

## TC-009 [MEDIUM] — Delete Counter

```gherkin
Feature: Delete Counter
  Scenario: User deletes a counter with confirmation
    Given a counter "Temporary" exists
    When the user clicks the 🗑️ delete icon
    Then a confirmation dialog "Delete 'Temporary'? This cannot be undone." appears
    When the user clicks "Delete"
    Then the counter is removed from the screen and localStorage

  Scenario: User cancels deletion
    When the user clicks 🗑️ and then "Cancel"
    Then the counter remains unchanged
```

**Result**: ✅ PASS

---

## TC-010 [MEDIUM] — Rename Counter

```gherkin
Feature: Rename Counter
  Scenario: User renames a counter via inline edit
    Given a counter named "Counter 1"
    When the user clicks on the counter name
    Then the name becomes an editable input
    When the user types "Daily Steps" and presses Enter
    Then the counter shows "Daily Steps"
    And history shows "rename: Counter 1 → Daily Steps"

  Scenario: Empty rename is rejected
    When the user clears the name and presses Enter
    Then the original name is restored
    And a toast error appears

  Scenario: Escape cancels rename
    When the user starts renaming and presses Escape
    Then the original name is restored without saving
```

**Result**: ✅ PASS  
**Notes**: Keyboard handling (Enter/Escape) confirmed. XSS test: `<b>Bold</b>` renders as literal text.

---

## Cross-Browser Test Results

| Browser | TC-001 | TC-002 | TC-003 | TC-004 | TC-005 | TC-006 | TC-007 | TC-008 |
|---------|--------|--------|--------|--------|--------|--------|--------|--------|
| Chrome 124 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Firefox 125 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Edge 124 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Safari 17 | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

**Overall Test Pass Rate: 10/10 (100%)**
