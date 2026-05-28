// counter-ui.js — DOM rendering and component management for DigitTally

export const CounterUI = {
  _grid: null,
  _historyList: null,
  _emptyState: null,
  _counterCount: null,

  init() {
    this._grid = document.getElementById('counter-grid');
    this._historyList = document.getElementById('history-list');
    this._emptyState = document.getElementById('empty-state');
    this._counterCount = document.getElementById('counter-count');
  },

  renderAll(counters) {
    if (!this._grid) return;
    this._grid.innerHTML = '';
    if (counters.length === 0) {
      this._emptyState && this._emptyState.classList.add('visible');
    } else {
      this._emptyState && this._emptyState.classList.remove('visible');
      counters.forEach(c => {
        const card = this._createCard(c);
        this._grid.appendChild(card);
      });
    }
    this._updateCounterCount(counters.length);
  },

  addCard(counter) {
    if (!this._grid) return;
    this._emptyState && this._emptyState.classList.remove('visible');
    const card = this._createCard(counter);
    this._grid.appendChild(card);
    this._updateCounterCount(this._grid.children.length);
  },

  updateCard(id, counter) {
    const card = document.querySelector(`[data-counter-id="${id}"]`);
    if (!card) return;
    const valueEl = card.querySelector('.counter-value');
    const btnInc = card.querySelector('.btn-increment');
    const btnDec = card.querySelector('.btn-decrement');
    const metaBadge = card.querySelector('.meta-step');

    if (valueEl) valueEl.textContent = counter.value;
    if (btnInc) btnInc.disabled = counter.max !== null && counter.value >= counter.max;
    if (btnDec) btnDec.disabled = counter.min !== null && counter.value <= counter.min;
    if (metaBadge) metaBadge.textContent = `step: ${counter.step}`;

    const atLimit = (counter.max !== null && counter.value >= counter.max) ||
                    (counter.min !== null && counter.value <= counter.min);
    card.classList.toggle('at-limit', atLimit);
  },

  removeCard(id) {
    const card = document.querySelector(`[data-counter-id="${id}"]`);
    if (card) card.remove();
    const remaining = this._grid ? this._grid.children.length : 0;
    this._updateCounterCount(remaining);
    if (remaining === 0) this._emptyState && this._emptyState.classList.add('visible');
  },

  updateCardName(id, name) {
    const card = document.querySelector(`[data-counter-id="${id}"]`);
    if (!card) return;
    const nameEl = card.querySelector('.counter-name');
    if (nameEl) nameEl.textContent = name;
  },

  updateHistoryPanel(entries) {
    if (!this._historyList) return;
    this._historyList.innerHTML = '';
    if (!entries || entries.length === 0) {
      this._historyList.innerHTML = '<p class="history-empty">No actions yet</p>';
      return;
    }
    entries.slice(0, 10).forEach(entry => {
      const el = this._createHistoryEntry(entry);
      this._historyList.appendChild(el);
    });
  },

  _createCard(counter) {
    const card = document.createElement('div');
    card.className = 'counter-card';
    card.dataset.counterId = counter.id;
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', `Counter: ${counter.name}`);

    const atLimit = (counter.max !== null && counter.value >= counter.max) ||
                    (counter.min !== null && counter.value <= counter.min);
    if (atLimit) card.classList.add('at-limit');

    const incDisabled = counter.max !== null && counter.value >= counter.max;
    const decDisabled = counter.min !== null && counter.value <= counter.min;

    const minDisplay = counter.min !== null ? counter.min : '—';
    const maxDisplay = counter.max !== null ? counter.max : '—';

    // Use textContent for name to prevent XSS
    const header = document.createElement('div');
    header.className = 'counter-card-header';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'counter-name';
    nameSpan.textContent = counter.name;
    nameSpan.setAttribute('title', 'Click to rename');
    nameSpan.setAttribute('role', 'button');
    nameSpan.setAttribute('tabindex', '0');
    nameSpan.setAttribute('aria-label', `Counter name: ${counter.name}. Click to rename.`);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.innerHTML = '🗑️';
    deleteBtn.setAttribute('aria-label', `Delete counter ${counter.name}`);
    deleteBtn.dataset.action = 'delete';
    deleteBtn.dataset.counterId = counter.id;

    header.appendChild(nameSpan);
    header.appendChild(deleteBtn);

    const valueArea = document.createElement('div');
    valueArea.className = 'counter-value-area';
    const valueEl = document.createElement('div');
    valueEl.className = 'counter-value';
    valueEl.textContent = counter.value;
    valueEl.setAttribute('aria-live', 'polite');
    valueEl.setAttribute('aria-label', `Value: ${counter.value}`);
    valueArea.appendChild(valueEl);

    const buttons = document.createElement('div');
    buttons.className = 'counter-buttons';

    const decBtn = document.createElement('button');
    decBtn.className = 'btn-counter btn-decrement';
    decBtn.textContent = '−';
    decBtn.disabled = decDisabled;
    decBtn.setAttribute('aria-label', `Decrement ${counter.name}`);
    decBtn.dataset.action = 'decrement';
    decBtn.dataset.counterId = counter.id;

    const resetBtn = document.createElement('button');
    resetBtn.className = 'btn-reset';
    resetBtn.textContent = 'Reset';
    resetBtn.setAttribute('aria-label', `Reset ${counter.name} to zero`);
    resetBtn.dataset.action = 'reset';
    resetBtn.dataset.counterId = counter.id;

    const incBtn = document.createElement('button');
    incBtn.className = 'btn-counter btn-increment';
    incBtn.textContent = '+';
    incBtn.disabled = incDisabled;
    incBtn.setAttribute('aria-label', `Increment ${counter.name}`);
    incBtn.dataset.action = 'increment';
    incBtn.dataset.counterId = counter.id;

    buttons.appendChild(decBtn);
    buttons.appendChild(resetBtn);
    buttons.appendChild(incBtn);

    const meta = document.createElement('div');
    meta.className = 'counter-meta';

    const stepBadge = document.createElement('span');
    stepBadge.className = 'meta-badge meta-step';
    stepBadge.textContent = `step: ${counter.step}`;

    const minBadge = document.createElement('span');
    minBadge.className = 'meta-badge';
    minBadge.textContent = `min: ${minDisplay}`;

    const maxBadge = document.createElement('span');
    maxBadge.className = 'meta-badge';
    maxBadge.textContent = `max: ${maxDisplay}`;

    const settingsBtn = document.createElement('button');
    settingsBtn.className = 'btn-settings';
    settingsBtn.textContent = '⚙ Settings';
    settingsBtn.setAttribute('aria-label', `Configure ${counter.name} settings`);
    settingsBtn.dataset.action = 'settings';
    settingsBtn.dataset.counterId = counter.id;

    meta.appendChild(stepBadge);
    meta.appendChild(minBadge);
    meta.appendChild(maxBadge);
    meta.appendChild(settingsBtn);

    card.appendChild(header);
    card.appendChild(valueArea);
    card.appendChild(buttons);
    card.appendChild(meta);

    return card;
  },

  _createHistoryEntry(entry) {
    const icons = {
      increment: '▲',
      decrement: '▼',
      reset: '⟳',
      rename: '✏️',
      create: '＋',
      delete: '✕'
    };

    const el = document.createElement('div');
    el.className = 'history-entry';

    const icon = document.createElement('span');
    icon.className = 'history-icon';
    icon.textContent = icons[entry.action] || '•';

    const details = document.createElement('div');
    details.className = 'history-details';

    const action = document.createElement('div');
    action.className = 'history-action';
    action.textContent = entry.action;

    const counterName = document.createElement('div');
    counterName.className = 'history-counter';
    counterName.textContent = entry.counterName || '';

    const values = document.createElement('div');
    values.className = 'history-values';
    if (entry.prevValue !== undefined && entry.newValue !== undefined) {
      values.textContent = `${entry.prevValue} → ${entry.newValue}`;
    }

    const time = document.createElement('div');
    time.className = 'history-time';
    time.textContent = entry.timestamp ? new Date(entry.timestamp).toLocaleTimeString() : '';

    details.appendChild(action);
    details.appendChild(counterName);
    details.appendChild(values);
    details.appendChild(time);

    el.appendChild(icon);
    el.appendChild(details);

    return el;
  },

  _updateCounterCount(n) {
    if (this._counterCount) {
      this._counterCount.textContent = `${n} counter${n !== 1 ? 's' : ''}`;
    }
  },

  showNameInput(id, currentName) {
    const card = document.querySelector(`[data-counter-id="${id}"]`);
    if (!card) return;
    const nameEl = card.querySelector('.counter-name');
    if (!nameEl) return;

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'counter-name-input';
    input.value = currentName;
    input.maxLength = 30;
    input.setAttribute('aria-label', 'Edit counter name');

    nameEl.replaceWith(input);
    input.focus();
    input.select();

    return input;
  },

  restoreNameDisplay(id, name) {
    const card = document.querySelector(`[data-counter-id="${id}"]`);
    if (!card) return;
    const input = card.querySelector('.counter-name-input');
    if (!input) return;

    const nameEl = document.createElement('span');
    nameEl.className = 'counter-name';
    nameEl.textContent = name;
    nameEl.setAttribute('title', 'Click to rename');
    nameEl.setAttribute('role', 'button');
    nameEl.setAttribute('tabindex', '0');
    nameEl.setAttribute('aria-label', `Counter name: ${name}. Click to rename.`);

    input.replaceWith(nameEl);
    return nameEl;
  }
};
