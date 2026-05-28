# DigitTally — Requirements Document

**Version**: 1.0.0  
**Date**: 2026-05-28  
**Author**: digitally_requirements_agent  
**JIRA Story**: [KAN-3](https://uayush.atlassian.net/browse/KAN-3)  
**Status**: Approved

---

## 1. Executive Summary

DigitTally is a pure client-side, zero-dependency Single Page Application (SPA) that provides
a multi-counter digital counting experience. Users can create multiple named counters, configure
step sizes and min/max limits, track history, and persist all data across browser sessions via
localStorage. The application requires no server, no npm, and no build tools — it runs directly
from `index.html` via `file://` or any static host.

---

## 2. User Story (KAN-3)

> **As a** user who needs to track multiple numerical counts simultaneously,  
> **I want** a web-based multi-counter application,  
> **So that** I can increment, decrement, reset, and configure counters, with all values
> persisting between sessions, and a history of recent actions for undo support.

**Priority**: High  
**Labels**: digital-counter, frontend, vanilla-js, spa  
**Acceptance Criteria**: All FRs below verified via Gherkin test cases TC-001 through TC-008.

---

## 3. Functional Requirements

### FR-1: Counter Display
- The application MUST display one or more counter cards on the main screen
- Each counter card MUST show: name, current value, step size, min/max limits (if set)
- Default initial state: one counter named "Counter 1" with value 0

### FR-2: Increment Operation
- User MUST be able to increment a counter's value by clicking a "+" button
- The increment amount MUST equal the counter's configured step size (default: 1)
- If the new value would exceed the configured maximum, the increment MUST be rejected
- The "+" button MUST appear visually disabled when at maximum value

### FR-3: Decrement Operation
- User MUST be able to decrement a counter's value by clicking a "−" button
- The decrement amount MUST equal the counter's configured step size (default: 1)
- If the new value would fall below the configured minimum, the decrement MUST be rejected
- The "−" button MUST appear visually disabled when at minimum value

### FR-4: Reset Operation
- User MUST be able to reset a counter's value to 0 via a "Reset" button
- Reset MUST be logged in the history as a reset action
- A confirmation dialog MUST appear before reset

### FR-5: Add Counter
- User MUST be able to add a new counter via an "Add Counter" button
- User MUST provide a name (required, max 30 chars) and optionally step, min, max
- New counter MUST appear immediately on screen and in localStorage

### FR-6: Delete Counter
- User MUST be able to delete a counter via a delete icon on each card
- A confirmation dialog MUST appear before deletion
- Deletion MUST remove the counter from localStorage and history

### FR-7: Rename Counter
- User MUST be able to rename a counter via inline click-to-edit on the name
- Name MUST be 1–30 characters, no empty names allowed

### FR-8: Configure Step Size
- User MUST be able to set a step size (positive integer, default 1) per counter
- Step size applies to both increment and decrement operations

### FR-9: Configure Min/Max Limits
- User MAY configure a minimum value (integer, may be negative)
- User MAY configure a maximum value (integer, must be > min if both set)
- Limits are optional; if not set, counter is unbounded

### FR-10: Undo Operation
- User MUST be able to undo the last action via an "Undo" button
- Up to 50 undo steps MUST be supported
- Undo applies to: increment, decrement, reset, rename

### FR-11: History Panel
- User MUST be able to view the last 10 actions in a history panel
- Each entry shows: action type, counter name, previous value, new value, timestamp

### FR-12: LocalStorage Persistence
- All counter values, names, step sizes, limits MUST persist across browser page reloads
- History MUST also persist up to 50 entries

### FR-13: Export to JSON
- User MUST be able to export all counters as a JSON file download
- Export format: `{ "counters": [...], "exportedAt": "ISO8601" }`

### FR-14: Import from JSON
- User MUST be able to import a previously exported JSON file
- Import MUST validate the JSON structure before applying
- Invalid JSON MUST show a user-friendly error message

### FR-15: Theme Toggle
- User MUST be able to toggle between dark and light themes
- Theme preference MUST persist in localStorage
- Default theme: dark

---

## 4. Non-Functional Requirements

### NFR-1: Performance
- Counter operations MUST update the DOM within 16ms (60fps)
- localStorage operations MUST not block the UI thread
- The app MUST handle 50+ counters without visible lag

### NFR-2: Browser Compatibility
- MUST work in: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- MUST NOT require any browser plugins or extensions

### NFR-3: Responsiveness
- Layout MUST adapt to screen widths from 320px (mobile) to 2560px (4K)
- Touch events MUST work for mobile increment/decrement

### NFR-4: Accessibility
- All interactive elements MUST have ARIA labels
- Full keyboard navigation MUST be supported (Tab, Enter, Space, Arrow keys)
- Color contrast MUST meet WCAG 2.1 AA standards

### NFR-5: Offline Operation
- The app MUST function fully offline (no CDN, no API calls)
- All assets MUST be self-contained

### NFR-6: Storage
- App MUST handle localStorage quota exceeded gracefully
- App MUST function (read-only) if localStorage is unavailable (private browsing)

---

## 5. Data Requirements

### 5.1 localStorage Schema Key: `digitTally`

```json
{
  "counters": [
    {
      "id": "uuid-v4",
      "name": "Counter 1",
      "value": 0,
      "step": 1,
      "min": null,
      "max": null,
      "createdAt": "2026-05-28T00:00:00.000Z",
      "updatedAt": "2026-05-28T00:00:00.000Z"
    }
  ],
  "history": [
    {
      "id": "uuid-v4",
      "counterId": "uuid-v4",
      "counterName": "Counter 1",
      "action": "increment",
      "prevValue": 4,
      "newValue": 5,
      "timestamp": "2026-05-28T00:00:01.000Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "maxHistorySize": 50
  }
}
```

### 5.2 Action Types
`increment` | `decrement` | `reset` | `rename` | `create` | `delete`

---

## 6. UI/UX Requirements

### 6.1 Layout
- Header: app name "DigitTally", theme toggle, global Undo button
- Main area: responsive grid of CounterCards (1 col mobile, 2–4 col desktop)
- Sidebar/bottom panel: History feed (last 10 actions)
- Footer: Add Counter button, Export/Import buttons

### 6.2 CounterCard Anatomy
```
┌─────────────────────────────┐
│ [Name] (editable)    [🗑️]   │
│                             │
│      [-]   [  42  ]   [+]   │
│                             │
│ Step: 1   Min: —   Max: 100 │
│       [Reset]               │
└─────────────────────────────┘
```

### 6.3 Color Scheme (Dark Theme)
- Background: `#1a1a2e`
- Card: `#16213e`
- Accent: `#0f3460`
- Text: `#e0e0e0`
- Increment: `#4CAF50`
- Decrement: `#f44336`
- Reset: `#FF9800`
- At limit (visual feedback): red glow on card border

---

## 7. Business Rules

- BR-1: Counter value must always be an integer
- BR-2: Step size must be a positive integer (≥ 1)
- BR-3: If both min and max are set, max must be strictly greater than min
- BR-4: Counter names must be unique within the session
- BR-5: History is immutable — past entries cannot be edited, only scrolled
- BR-6: Export preserves all counter states exactly as displayed

---

## 8. Error Scenarios

| Scenario | Expected Behavior |
|----------|------------------|
| localStorage unavailable | Show banner "Storage unavailable — changes won't persist". App still functions. |
| localStorage quota exceeded | Show toast "Storage full — export your counters to free space" |
| Import: invalid JSON | Show error "Invalid file format. Please use an exported DigitTally file." |
| Import: mismatched schema | Show error with specific field that failed validation |
| Counter name conflict | Show inline error "A counter with this name already exists" |
| Max/min value conflict | Show inline error "Maximum must be greater than minimum" |

---

## 9. Success Metrics

- All 8 manual BDD test cases (TC-001 through TC-008) pass
- All 3 Playwright HIGH priority tests pass
- No JavaScript errors in browser console
- Lighthouse Performance score ≥ 90
- Lighthouse Accessibility score ≥ 95
- App loads in < 500ms on a 3G connection (no external resources)

---

## 10. Timeline

| Milestone | Target |
|-----------|--------|
| Requirements complete | Day 1 |
| Architecture complete | Day 1 |
| Implementation complete | Day 2 |
| Testing complete | Day 2 |
| PR created and merged | Day 3 |
