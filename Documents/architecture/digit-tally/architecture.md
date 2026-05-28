# DigitTally — Architecture Document

**Version**: 1.0.0  
**Date**: 2026-05-28  
**Author**: digitally_architecture_agent  
**JIRA Story**: [KAN-3](https://uayush.atlassian.net/browse/KAN-3)  
**Status**: Approved

---

## 1. Architecture Overview

DigitTally is a **zero-dependency, pure client-side SPA** using the **Module Pattern**
with a centralized event bus for inter-module communication. The architecture prioritizes:
- **Portability**: Runs from `file://` or any static host
- **Testability**: Business logic isolated from DOM
- **Maintainability**: Clear module boundaries, single-responsibility

### Architecture Style
```
Event-Driven Module Pattern (vanilla ES6)
No framework | No build tool | No npm
```

---

## 2. System Context Diagram

```mermaid
graph TD
    User([👤 User]) -->|clicks, types| Browser
    Browser -->|renders| App[DigitTally SPA]
    App -->|reads/writes| LS[(localStorage)]
    App -->|downloads| File[JSON Export File]
    File -.->|upload| App
```

---

## 3. Component Architecture

```mermaid
graph TD
    HTML[index.html - Shell] --> AppJS[app.js - Bootstrap + EventBus]
    AppJS --> Store[counter-store.js - State + localStorage]
    AppJS --> UI[counter-ui.js - DOM Components]
    AppJS --> Hist[history.js - Undo/Redo Stack]
    Store --> LS[(localStorage - digitTally key)]
    UI --> Cards[CounterCard DOM elements]
    Hist --> Undo[Undo button]
    AppJS --> Utils[utils.js - UUID, validators, formatters]
```

---

## 4. Module Specifications

### 4.1 `index.html` — Shell
- Semantic HTML5 structure: `<header>`, `<main>`, `<aside>`, `<footer>`
- Loads all JS modules via `<script type="module">`
- Contains no inline JavaScript
- Contains no inline styles (all styles in styles.css)

### 4.2 `app.js` — Bootstrap & Event Bus
Responsibilities:
- Initialize modules on `DOMContentLoaded`
- Implement a simple publish/subscribe event bus
- Wire DOM events to module functions
- Handle global keyboard shortcuts

```javascript
// Event bus API
const EventBus = {
  listeners: {},
  on(event, fn)    // Subscribe
  off(event, fn)   // Unsubscribe
  emit(event, data) // Publish
}
```

Events published:
| Event | Data | Trigger |
|-------|------|---------|
| `counter:increment` | `{ id, prevValue, newValue }` | "+" click |
| `counter:decrement` | `{ id, prevValue, newValue }` | "−" click |
| `counter:reset` | `{ id, prevValue }` | Reset click |
| `counter:add` | `{ counter }` | Add dialog submit |
| `counter:delete` | `{ id }` | Delete confirm |
| `counter:rename` | `{ id, oldName, newName }` | Inline edit blur |
| `history:undo` | `{ action }` | Undo click |

### 4.3 `counter-store.js` — State Manager
Responsibilities:
- Single source of truth for counter state
- All localStorage reads/writes
- Business rule enforcement (min/max/step)

```javascript
const CounterStore = {
  getAll()                           // → Counter[]
  getById(id)                        // → Counter | null
  create({ name, step, min, max })   // → Counter
  increment(id)                      // → { success, counter, error? }
  decrement(id)                      // → { success, counter, error? }
  reset(id)                          // → Counter
  update(id, patch)                  // → Counter
  delete(id)                         // → boolean
  export()                           // → JSON string
  import(json)                       // → { success, count, errors[] }
  _save()                            // Private: write to localStorage
  _load()                            // Private: read from localStorage
}
```

### 4.4 `counter-ui.js` — DOM Component Renderer
Responsibilities:
- Render CounterCard HTML for each counter
- Update specific card DOM on state change (no full re-render)
- Apply visual feedback (disabled buttons, limit glow)

```javascript
const CounterUI = {
  renderAll(counters)          // Full render of counter grid
  renderCard(counter)          // Single card HTML string
  updateCard(id, counter)      // In-place DOM update
  updateButtonStates(counter)  // Enable/disable +/- based on limits
  showAddDialog()              // Show modal for new counter
  showRenameInput(id)          // Inline edit for counter name
  showHistoryPanel(entries)    // Render history sidebar
}
```

### 4.5 `history.js` — Undo/Redo Stack
Responsibilities:
- Maintain a fixed-size stack (max 50 entries) in localStorage
- Push action on every state mutation
- Pop and apply undo on undo trigger

```javascript
const History = {
  push(action)     // Add action to stack and localStorage
  pop()            // Remove and return last action
  peek()           // Return last action without removing
  getAll()         // Return all history entries (for display)
  clear()          // Clear history
  canUndo()        // boolean
}
```

### 4.6 `utils.js` — Helpers
```javascript
const Utils = {
  generateId()           // UUID v4 (crypto.randomUUID or fallback)
  formatTimestamp(iso)   // "May 28, 2026 14:30"
  validateCounterName(s) // { valid, error? }
  validateStep(n)        // { valid, error? }
  validateLimits(min, max) // { valid, error? }
  clamp(value, min, max) // Math.min(Math.max(value, min), max)
  sanitizeName(s)        // Trim and strip HTML tags
}
```

---

## 5. Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant UI as counter-ui.js
    participant Bus as EventBus
    participant Store as counter-store.js
    participant Hist as history.js
    participant LS as localStorage

    U->>UI: Click "+" on Counter A
    UI->>Bus: emit('counter:increment', {id: 'A'})
    Bus->>Store: increment('A')
    Store->>LS: write updated state
    Store-->>Bus: return { success, counter }
    Bus->>Hist: push({ action:'increment', ... })
    Hist->>LS: write history
    Bus->>UI: updateCard('A', counter)
    UI-->>U: DOM updated (value + 1)
```

---

## 6. localStorage Schema

```
Key: "digitTally"
Value: JSON object

{
  "counters": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "name": "Counter 1",
      "value": 42,
      "step": 1,
      "min": null,
      "max": 100,
      "createdAt": "2026-05-28T00:00:00.000Z",
      "updatedAt": "2026-05-28T14:30:00.000Z"
    }
  ],
  "history": [
    {
      "id": "uuid",
      "counterId": "uuid",
      "counterName": "Counter 1",
      "action": "increment",
      "prevValue": 41,
      "newValue": 42,
      "timestamp": "2026-05-28T14:30:00.000Z"
    }
  ],
  "settings": {
    "theme": "dark",
    "maxHistorySize": 50
  }
}
```

---

## 7. File Structure

```
digit-tally/
├── index.html              # Entry point and HTML shell
├── css/
│   └── styles.css          # All styles, CSS variables, responsive breakpoints
└── js/
    ├── app.js              # Bootstrap, EventBus, keyboard shortcuts
    ├── counter-store.js    # State management, localStorage, business rules
    ├── counter-ui.js       # DOM rendering and updates
    ├── history.js          # Undo/redo history stack
    └── utils.js            # Pure helper functions
```

---

## 8. Security Considerations

| Risk | Mitigation |
|------|-----------|
| XSS via counter names | Sanitize all user input via `Utils.sanitizeName()` before DOM insertion. Use `textContent` not `innerHTML` for names. |
| Malicious JSON import | Validate JSON schema before applying. Reject if structure doesn't match expected format. |
| localStorage injection | All reads validated against expected schema after parsing. |
| Prototype pollution | Use `Object.create(null)` for plain data objects. |

---

## 9. Accessibility Architecture

- All buttons: `aria-label`, `role="button"`
- Counter value: `aria-live="polite"` for screen reader announcements
- Keyboard: Tab order follows visual order; Enter/Space activate buttons
- Theme toggle: `aria-pressed` attribute reflects current state
- Focus management: Dialog traps focus while open

---

## 10. Technology Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Framework | None | Zero dependency, runs from file://, maximum portability |
| Build tool | None | No Node.js required for end users |
| State management | Module pattern + localStorage | Simple, persistent, no library needed |
| Module system | ES6 modules | Native browser support, no bundler needed |
| UUID generation | `crypto.randomUUID()` with Math.random() fallback | Secure, built-in |
| Styling | CSS custom properties | Theme switching without JS |
| Testing | Playwright | Industry standard for E2E browser testing |
