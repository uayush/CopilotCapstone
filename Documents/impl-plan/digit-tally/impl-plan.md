# DigitTally — Implementation Plan

**Version**: 1.0.0  
**Date**: 2026-05-28  
**Author**: digitally_implementation_planning_agent  
**JIRA Story**: [KAN-3](https://uayush.atlassian.net/browse/KAN-3)  
**Total Tasks**: 22  
**Status**: Approved

---

## Task Summary

| Level | Tasks | Description |
|-------|-------|-------------|
| P0 | 3 | Project Foundation — no dependencies |
| P1 | 3 | Core State & Logic — depends on P0 |
| P2 | 9 | UI Components & Features — depends on P1 |
| P3 | 7 | Polish, Accessibility, Testing — depends on P2 |

---

## P0 — Project Foundation

### TASK-01: Create index.html shell
**Description**: Create `digit-tally/index.html` with complete semantic HTML5 structure.
Includes: `<header>` (logo, theme toggle, undo), `<main>` (counter grid), `<aside>` (history panel), `<footer>` (add/export/import buttons). No inline JS. No inline styles.
**Commit**: `feat(digit-tally): TASK-01 HTML shell with semantic structure`
**JIRA Subtask**: KAN-3-01
**Estimated**: 30 min

### TASK-02: Create css/styles.css
**Description**: Create `digit-tally/css/styles.css` with:
- CSS custom properties: `--bg`, `--card-bg`, `--text`, `--accent`, `--btn-inc`, `--btn-dec`, `--btn-reset`
- Dark theme (default) and light theme (`[data-theme="light"]`)
- Base reset, flexbox/grid layout
- CounterCard styles: card container, value display, button group
- Responsive breakpoints: 320px, 768px, 1200px
**Commit**: `feat(digit-tally): TASK-02 CSS with custom properties and responsive layout`
**JIRA Subtask**: KAN-3-02
**Estimated**: 45 min

### TASK-03: Create js/utils.js
**Description**: Create `digit-tally/js/utils.js` with pure functions:
- `generateId()` — crypto.randomUUID() with getRandomValues() fallback
- `formatTimestamp(iso)` — human-readable date string
- `validateCounterName(s)` — returns `{ valid, error }`
- `validateStep(n)` — positive integer check
- `validateLimits(min, max)` — coherence check
- `clamp(v, min, max)` — numeric clamp
- `sanitizeName(s)` — trim + strip HTML tags (security)
**Commit**: `feat(digit-tally): TASK-03 utils.js pure helper functions`
**JIRA Subtask**: KAN-3-03
**Estimated**: 20 min

---

## P1 — Core State Management

### TASK-04: Create js/counter-store.js
**Description**: Create `digit-tally/js/counter-store.js` with full CRUD API:
- `getAll()`, `getById()`, `create()`, `increment()`, `decrement()`, `reset()`, `update()`, `delete()`
- `_load()` reads from localStorage key `digitTally`
- `_save()` writes to localStorage — catches `QuotaExceededError`, trims history, retries
- Business rules: step enforcement, min/max enforcement, name uniqueness
**Commit**: `feat(digit-tally): TASK-04 counter-store.js with CRUD and localStorage`
**JIRA Subtask**: KAN-3-04
**Estimated**: 45 min

### TASK-05: Create js/history.js
**Description**: Create `digit-tally/js/history.js`:
- Fixed-size stack in localStorage (`maxHistorySize`: 50)
- `push(action)`, `pop()`, `peek()`, `getAll()`, `clear()`, `canUndo()`
- Each action: `{ id, counterId, counterName, action, prevValue, newValue, timestamp }`
- On push: if stack > 50, drop oldest entry
**Commit**: `feat(digit-tally): TASK-05 history.js undo stack`
**JIRA Subtask**: KAN-3-05
**Estimated**: 25 min

### TASK-06: Create js/app.js — EventBus and Bootstrap
**Description**: Create `digit-tally/js/app.js`:
- EventBus: `on()`, `off()`, `emit()` with Map-based listener registry
- `DOMContentLoaded` handler: load counters from store, render all, bind global events
- Wire Undo button to `History.pop()` + `CounterStore` reverse operation
- Keyboard shortcuts: `Ctrl+Z` = Undo, `+`/`-` keys on focused card
**Commit**: `feat(digit-tally): TASK-06 app.js EventBus and bootstrap`
**JIRA Subtask**: KAN-3-06
**Estimated**: 30 min

---

## P2 — UI Components & Features

### TASK-07: Implement CounterCard component
**Description**: In `counter-ui.js`, implement `renderCard(counter)` and `renderAll(counters)`.
Card HTML: name (editable), value display, [−], [+], [Reset] buttons, step/limit badge.
Use `textContent` only for user data (XSS prevention — MAJ-01 from design review).
**Commit**: `feat(digit-tally): TASK-07 CounterCard DOM component`
**JIRA Subtask**: KAN-3-07
**Estimated**: 40 min

### TASK-08: Implement increment/decrement event handlers
**Description**: Wire "+" and "−" clicks to `CounterStore.increment/decrement()`.
After store update: call `CounterUI.updateCard()`, push to `History`, emit `counter:increment/decrement`.
Disable button at limit, add CSS class `at-limit` for visual feedback.
**Commit**: `feat(digit-tally): TASK-08 increment/decrement handlers`
**JIRA Subtask**: KAN-3-08
**Estimated**: 20 min

### TASK-09: Implement Reset with confirmation
**Description**: Reset button opens a `<dialog>` confirmation. On confirm: `CounterStore.reset()`,
update DOM, push history entry `{ action: 'reset', prevValue, newValue: 0 }`.
**Commit**: `feat(digit-tally): TASK-09 reset with confirmation dialog`
**JIRA Subtask**: KAN-3-09
**Estimated**: 20 min

### TASK-10: Implement Add Counter dialog
**Description**: "Add Counter" button opens `<dialog>` with form: name (required), step (default 1),
min (optional), max (optional). On submit: validate via `Utils`, call `CounterStore.create()`,
re-render grid. Show inline validation errors.
**Commit**: `feat(digit-tally): TASK-10 add counter dialog with validation`
**JIRA Subtask**: KAN-3-10
**Estimated**: 35 min

### TASK-11: Implement Delete Counter with confirmation
**Description**: Delete icon per card opens `<dialog>` "Delete 'Name'? This cannot be undone."
On confirm: `CounterStore.delete()`, remove card from DOM, clear history entries for this counter.
**Commit**: `feat(digit-tally): TASK-11 delete counter with confirmation`
**JIRA Subtask**: KAN-3-11
**Estimated**: 20 min

### TASK-12: Implement Inline Rename
**Description**: Click on counter name → convert to `<input>` with current name prefilled.
On blur/Enter: validate, call `CounterStore.update()`, push rename history entry.
On Escape: cancel without saving.
**Commit**: `feat(digit-tally): TASK-12 inline rename with keyboard support`
**JIRA Subtask**: KAN-3-12
**Estimated**: 25 min

### TASK-13: Implement Step/Limit Editor
**Description**: Per-card "Settings" icon opens `<dialog>` for editing step, min, max.
Validate: step ≥ 1, max > min if both set. On save: `CounterStore.update()`, refresh card display.
**Commit**: `feat(digit-tally): TASK-13 step and limit editor`
**JIRA Subtask**: KAN-3-13
**Estimated**: 30 min

### TASK-14: Implement Undo
**Description**: Global Undo button + Ctrl+Z: call `History.pop()`, reverse the action
via `CounterStore.update()` with `prevValue`. Disable button when `!History.canUndo()`.
**Commit**: `feat(digit-tally): TASK-14 undo functionality`
**JIRA Subtask**: KAN-3-14
**Estimated**: 25 min

### TASK-15: Implement History Panel
**Description**: `<aside>` sidebar shows last 10 history entries in reverse chronological order.
Each entry: icon (▲/▼/⟳), counter name, "4 → 5", relative timestamp.
Updates after every state mutation via EventBus subscription.
**Commit**: `feat(digit-tally): TASK-15 history panel display`
**JIRA Subtask**: KAN-3-15
**Estimated**: 30 min

---

## P3 — Polish, Accessibility & Robustness

### TASK-16: Export to JSON
**Description**: "Export" button: `CounterStore.export()` → JSON blob → `<a download>` click.
Filename: `digit-tally-export-YYYY-MM-DD.json`.
**Commit**: `feat(digit-tally): TASK-16 JSON export`
**JIRA Subtask**: KAN-3-16
**Estimated**: 15 min

### TASK-17: Import from JSON
**Description**: "Import" button: hidden `<input type="file">` → FileReader → validate JSON schema →
`CounterStore.import()`. Show success toast "Imported N counters" or error message on failure.
**Commit**: `feat(digit-tally): TASK-17 JSON import with validation`
**JIRA Subtask**: KAN-3-17
**Estimated**: 25 min

### TASK-18: Dark/Light Theme Toggle
**Description**: Theme toggle button in header: toggles `data-theme="light"` on `<html>`.
CSS custom properties handle all color changes automatically.
Persist theme in `CounterStore` settings object (reuses existing localStorage).
**Commit**: `feat(digit-tally): TASK-18 dark/light theme toggle`
**JIRA Subtask**: KAN-3-18
**Estimated**: 15 min

### TASK-19: Visual Limit Feedback
**Description**: When counter is at min OR max: add CSS class `counter-at-limit` to card.
CSS applies `box-shadow: 0 0 8px red`. Remove class when value moves away from limit.
**Commit**: `feat(digit-tally): TASK-19 visual limit feedback`
**JIRA Subtask**: KAN-3-19
**Estimated**: 15 min

### TASK-20: Keyboard Accessibility
**Description**: 
- All buttons: visible focus ring, `aria-label`
- Counter value: `aria-live="polite"` for screen reader announcements
- Dialogs: focus trap, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`
- Theme toggle: `aria-pressed` attribute
- Tab order: logical left-to-right, top-to-bottom
**Commit**: `feat(digit-tally): TASK-20 full keyboard and ARIA accessibility`
**JIRA Subtask**: KAN-3-20
**Estimated**: 40 min

### TASK-21: Storage Error Handling
**Description**: Wrap all `localStorage.setItem()` calls in try/catch for `QuotaExceededError`.
On quota error: trim history by 50%, retry, show toast if still failing.
On localStorage unavailable (private browsing): show persistent banner, disable export/import.
**Commit**: `feat(digit-tally): TASK-21 localStorage error handling`
**JIRA Subtask**: KAN-3-21
**Estimated**: 20 min

### TASK-22: Toast Notification System
**Description**: Create a lightweight toast system (no library):
- `showToast(message, type)` where type = `success | error | warning | info`
- Auto-dismiss after 4 seconds
- Stacks up to 3 toasts
- Positioned: bottom-right, above footer
**Commit**: `feat(digit-tally): TASK-22 toast notification system`
**JIRA Subtask**: KAN-3-22
**Estimated**: 20 min

---

## Dependency Graph

```
P0: TASK-01, TASK-02, TASK-03 (parallel)
       ↓
P1: TASK-04 (needs 03), TASK-05 (needs 04), TASK-06 (needs 04+05)
       ↓
P2: TASK-07 (needs 06), then 08→09→10→11→12→13→14→15 (sequential)
       ↓
P3: TASK-16→22 (mostly parallel, need P2 complete)
```

---

## Total Estimated Effort: ~9.5 hours
