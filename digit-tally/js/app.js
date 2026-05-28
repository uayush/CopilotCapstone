// app.js — Bootstrap, EventBus, and event wiring for DigitTally

import { CounterStore } from './counter-store.js';
import { History } from './history.js';
import { CounterUI } from './counter-ui.js';
import { Utils } from './utils.js';

// ============ EventBus ============
export const EventBus = {
  _listeners: new Map(),

  on(event, fn) {
    if (!this._listeners.has(event)) this._listeners.set(event, []);
    this._listeners.get(event).push(fn);
  },

  off(event, fn) {
    if (!this._listeners.has(event)) return;
    this._listeners.set(event, this._listeners.get(event).filter(f => f !== fn));
  },

  emit(event, data) {
    (this._listeners.get(event) || []).forEach(fn => fn(data));
  }
};

// ============ Toast System ============
const Toast = {
  _container: null,
  _queue: [],

  init() {
    this._container = document.getElementById('toast-container');
  },

  show(message, type = 'info') {
    if (!this._container || this._queue.length >= 3) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✓', error: '✕', warning: '⚠', info: 'ℹ' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
    this._container.appendChild(toast);
    this._queue.push(toast);

    setTimeout(() => {
      toast.classList.add('fade-out');
      toast.addEventListener('animationend', () => {
        toast.remove();
        this._queue = this._queue.filter(t => t !== toast);
      }, { once: true });
    }, 4000);
  }
};

// ============ Dialog Helpers ============
function openDialog(id) {
  const d = document.getElementById(id);
  if (d) d.showModal();
}

function closeDialog(id) {
  const d = document.getElementById(id);
  if (d) d.close();
}

// ============ Main Bootstrap ============
document.addEventListener('DOMContentLoaded', () => {
  CounterUI.init();
  Toast.init();

  let storageAvailable = true;
  try {
    localStorage.setItem('_dt_test', '1');
    localStorage.removeItem('_dt_test');
  } catch {
    storageAvailable = false;
    const banner = document.getElementById('storage-warning');
    if (banner) banner.classList.add('visible');
  }

  // Load initial state
  const counters = CounterStore.getAll();
  const settings = CounterStore.getSettings();

  // Apply saved theme
  document.documentElement.dataset.theme = settings.theme || 'dark';
  const themeBtn = document.getElementById('btn-theme');
  if (themeBtn) {
    themeBtn.textContent = settings.theme === 'light' ? '🌙' : '☀️';
    themeBtn.setAttribute('aria-pressed', settings.theme === 'light' ? 'false' : 'true');
  }

  // Render counters
  if (counters.length === 0) {
    // Create default counter on first load
    const result = CounterStore.create({ name: 'Counter 1' });
    CounterUI.renderAll(CounterStore.getAll());
  } else {
    CounterUI.renderAll(counters);
  }

  // Render history
  CounterUI.updateHistoryPanel(History.getLast(10));
  updateUndoBtn();

  // ============ Counter Grid Event Delegation ============
  document.getElementById('counter-grid').addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, counterId } = btn.dataset;

    if (action === 'increment') handleIncrement(counterId);
    else if (action === 'decrement') handleDecrement(counterId);
    else if (action === 'reset') handleResetConfirm(counterId);
    else if (action === 'delete') handleDeleteConfirm(counterId);
    else if (action === 'settings') handleOpenSettings(counterId);
  });

  // Counter name click-to-rename
  document.getElementById('counter-grid').addEventListener('click', e => {
    const nameEl = e.target.closest('.counter-name');
    if (!nameEl) return;
    const card = nameEl.closest('[data-counter-id]');
    if (!card) return;
    handleRenameStart(card.dataset.counterId, nameEl.textContent);
  });

  document.getElementById('counter-grid').addEventListener('keydown', e => {
    const nameEl = e.target.closest('.counter-name');
    if (nameEl && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const card = nameEl.closest('[data-counter-id]');
      handleRenameStart(card.dataset.counterId, nameEl.textContent);
    }
  });

  // ============ Undo Button ============
  document.getElementById('btn-undo').addEventListener('click', handleUndo);

  // ============ Theme Toggle ============
  document.getElementById('btn-theme').addEventListener('click', () => {
    const current = document.documentElement.dataset.theme || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    const btn = document.getElementById('btn-theme');
    btn.textContent = next === 'light' ? '🌙' : '☀️';
    btn.setAttribute('aria-pressed', next === 'light' ? 'false' : 'true');
    CounterStore.updateSettings({ theme: next });
    Toast.show(`Switched to ${next} theme`, 'info');
  });

  // ============ Add Counter Dialog ============
  document.getElementById('btn-add-counter').addEventListener('click', () => {
    document.getElementById('add-name').value = '';
    document.getElementById('add-step').value = '1';
    document.getElementById('add-min').value = '';
    document.getElementById('add-max').value = '';
    clearFieldErrors('add-counter-dialog');
    openDialog('add-counter-dialog');
  });

  document.getElementById('btn-add-confirm').addEventListener('click', () => {
    const name = document.getElementById('add-name').value;
    const step = document.getElementById('add-step').value;
    const min = document.getElementById('add-min').value;
    const max = document.getElementById('add-max').value;

    clearFieldErrors('add-counter-dialog');
    let hasError = false;

    const nameV = Utils.validateCounterName(name);
    if (!nameV.valid) { showFieldError('add-name-error', nameV.error); hasError = true; }

    const stepV = Utils.validateStep(step);
    if (!stepV.valid) { showFieldError('add-step-error', stepV.error); hasError = true; }

    const limV = Utils.validateLimits(
      min !== '' ? min : null,
      max !== '' ? max : null
    );
    if (!limV.valid) { showFieldError('add-max-error', limV.error); hasError = true; }

    if (hasError) return;

    const result = CounterStore.create({
      name,
      step: parseInt(step) || 1,
      min: min !== '' ? parseInt(min) : null,
      max: max !== '' ? parseInt(max) : null
    });

    if (!result.success) {
      showFieldError('add-name-error', result.error);
      return;
    }

    History.push({ counterId: result.counter.id, counterName: result.counter.name, action: 'create', prevValue: null, newValue: 0 });
    CounterUI.addCard(result.counter);
    CounterUI.updateHistoryPanel(History.getLast(10));
    closeDialog('add-counter-dialog');
    Toast.show(`Counter "${result.counter.name}" created`, 'success');

    if (result.quotaExceeded) Toast.show('Storage is full — some data may not persist', 'warning');
  });

  document.getElementById('btn-add-cancel').addEventListener('click', () => closeDialog('add-counter-dialog'));

  // ============ Reset Confirm Dialog ============
  let pendingResetId = null;

  function handleResetConfirm(id) {
    const counter = CounterStore.getById(id);
    if (!counter) return;
    pendingResetId = id;
    document.getElementById('reset-counter-name').textContent = counter.name;
    openDialog('reset-confirm-dialog');
  }

  document.getElementById('btn-reset-confirm').addEventListener('click', () => {
    if (!pendingResetId) return;
    const result = CounterStore.reset(pendingResetId);
    if (result.success) {
      History.push({ counterId: pendingResetId, counterName: result.counter.name, action: 'reset', prevValue: result.prevValue, newValue: 0 });
      CounterUI.updateCard(pendingResetId, result.counter);
      CounterUI.updateHistoryPanel(History.getLast(10));
      updateUndoBtn();
    }
    pendingResetId = null;
    closeDialog('reset-confirm-dialog');
    Toast.show('Counter reset to 0', 'info');
  });

  document.getElementById('btn-reset-cancel').addEventListener('click', () => {
    pendingResetId = null;
    closeDialog('reset-confirm-dialog');
  });

  // ============ Delete Confirm Dialog ============
  let pendingDeleteId = null;

  function handleDeleteConfirm(id) {
    const counter = CounterStore.getById(id);
    if (!counter) return;
    pendingDeleteId = id;
    document.getElementById('delete-counter-name').textContent = counter.name;
    openDialog('delete-confirm-dialog');
  }

  document.getElementById('btn-delete-confirm').addEventListener('click', () => {
    if (!pendingDeleteId) return;
    const counter = CounterStore.getById(pendingDeleteId);
    const result = CounterStore.delete(pendingDeleteId);
    if (result.success) {
      CounterUI.removeCard(pendingDeleteId);
      if (counter) Toast.show(`"${counter.name}" deleted`, 'info');
    }
    pendingDeleteId = null;
    closeDialog('delete-confirm-dialog');
  });

  document.getElementById('btn-delete-cancel').addEventListener('click', () => {
    pendingDeleteId = null;
    closeDialog('delete-confirm-dialog');
  });

  // ============ Settings Dialog ============
  let pendingSettingsId = null;

  function handleOpenSettings(id) {
    const counter = CounterStore.getById(id);
    if (!counter) return;
    pendingSettingsId = id;
    document.getElementById('settings-counter-title').textContent = `Settings — ${counter.name}`;
    document.getElementById('settings-step').value = counter.step;
    document.getElementById('settings-min').value = counter.min !== null ? counter.min : '';
    document.getElementById('settings-max').value = counter.max !== null ? counter.max : '';
    clearFieldErrors('settings-dialog');
    openDialog('settings-dialog');
  }

  document.getElementById('btn-settings-save').addEventListener('click', () => {
    if (!pendingSettingsId) return;
    const step = document.getElementById('settings-step').value;
    const min = document.getElementById('settings-min').value;
    const max = document.getElementById('settings-max').value;

    clearFieldErrors('settings-dialog');
    let hasError = false;

    const stepV = Utils.validateStep(step);
    if (!stepV.valid) { showFieldError('settings-step-error', stepV.error); hasError = true; }

    const limV = Utils.validateLimits(min !== '' ? min : null, max !== '' ? max : null);
    if (!limV.valid) { showFieldError('settings-max-error', limV.error); hasError = true; }

    if (hasError) return;

    const result = CounterStore.update(pendingSettingsId, {
      step: parseInt(step) || 1,
      min: min !== '' ? min : null,
      max: max !== '' ? max : null
    });

    if (result.success) {
      CounterUI.updateCard(pendingSettingsId, result.counter);
      Toast.show('Settings saved', 'success');
    }
    pendingSettingsId = null;
    closeDialog('settings-dialog');
  });

  document.getElementById('btn-settings-cancel').addEventListener('click', () => {
    pendingSettingsId = null;
    closeDialog('settings-dialog');
  });

  // ============ Export ============
  document.getElementById('btn-export').addEventListener('click', () => {
    const json = CounterStore.export();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `digit-tally-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    Toast.show('Counters exported', 'success');
  });

  // ============ Import ============
  document.getElementById('btn-import').addEventListener('click', () => {
    document.getElementById('file-import').click();
  });

  document.getElementById('file-import').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const result = CounterStore.import(ev.target.result);
      if (result.success) {
        CounterUI.renderAll(CounterStore.getAll());
        Toast.show(`Imported ${result.count} counter${result.count !== 1 ? 's' : ''}`, 'success');
      } else {
        Toast.show(result.error, 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // ============ Keyboard Shortcuts ============
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      handleUndo();
    }
  });

  // ============ Handlers ============
  function handleIncrement(id) {
    const result = CounterStore.increment(id);
    if (result.success) {
      History.push({ counterId: id, counterName: result.counter.name, action: 'increment', prevValue: result.prevValue, newValue: result.counter.value });
      CounterUI.updateCard(id, result.counter);
      CounterUI.updateHistoryPanel(History.getLast(10));
      updateUndoBtn();
      if (result.quotaExceeded) Toast.show('Storage full', 'warning');
    } else if (result.error === 'Maximum limit reached') {
      Toast.show('Maximum limit reached', 'warning');
    }
  }

  function handleDecrement(id) {
    const result = CounterStore.decrement(id);
    if (result.success) {
      History.push({ counterId: id, counterName: result.counter.name, action: 'decrement', prevValue: result.prevValue, newValue: result.counter.value });
      CounterUI.updateCard(id, result.counter);
      CounterUI.updateHistoryPanel(History.getLast(10));
      updateUndoBtn();
    } else if (result.error === 'Minimum limit reached') {
      Toast.show('Minimum limit reached', 'warning');
    }
  }

  function handleUndo() {
    if (!History.canUndo()) return;
    const entry = History.pop();
    if (!entry) return;

    if (entry.action === 'increment' || entry.action === 'decrement' || entry.action === 'reset') {
      const result = CounterStore.update(entry.counterId, { value: entry.prevValue });
      if (result.success) {
        CounterUI.updateCard(entry.counterId, result.counter);
        CounterUI.updateHistoryPanel(History.getLast(10));
        Toast.show(`Undid ${entry.action}`, 'info');
      }
    } else if (entry.action === 'rename') {
      const result = CounterStore.update(entry.counterId, { name: entry.prevValue });
      if (result.success) {
        CounterUI.updateCardName(entry.counterId, result.counter.name);
        CounterUI.updateHistoryPanel(History.getLast(10));
        Toast.show('Undid rename', 'info');
      }
    }
    updateUndoBtn();
  }

  function handleRenameStart(id, currentName) {
    const input = CounterUI.showNameInput(id, currentName);
    if (!input) return;

    const commit = () => {
      const newName = input.value.trim();
      if (!newName || newName === currentName) {
        CounterUI.restoreNameDisplay(id, currentName);
        return;
      }
      const validation = Utils.validateCounterName(newName);
      if (!validation.valid) {
        Toast.show(validation.error, 'error');
        CounterUI.restoreNameDisplay(id, currentName);
        return;
      }
      const result = CounterStore.update(id, { name: newName });
      if (result.success) {
        History.push({ counterId: id, counterName: result.counter.name, action: 'rename', prevValue: currentName, newValue: newName });
        CounterUI.restoreNameDisplay(id, result.counter.name);
        CounterUI.updateHistoryPanel(History.getLast(10));
        updateUndoBtn();
      } else {
        Toast.show(result.error, 'error');
        CounterUI.restoreNameDisplay(id, currentName);
      }
    };

    input.addEventListener('blur', commit, { once: true });
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); input.blur(); }
      if (e.key === 'Escape') { input.value = currentName; input.blur(); }
    });
  }

  function updateUndoBtn() {
    const btn = document.getElementById('btn-undo');
    if (btn) btn.disabled = !History.canUndo();
  }

  function showFieldError(id, msg) {
    const el = document.getElementById(id);
    if (el) { el.textContent = msg; el.classList.add('visible'); }
  }

  function clearFieldErrors(dialogId) {
    const dialog = document.getElementById(dialogId);
    if (dialog) dialog.querySelectorAll('.field-error').forEach(el => el.classList.remove('visible'));
  }
});
