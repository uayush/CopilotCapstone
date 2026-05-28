// counter-store.js — State management and localStorage for DigitTally

import { Utils } from './utils.js';

const STORE_KEY = 'digitTally';

const DEFAULT_STATE = {
  counters: [],
  settings: { theme: 'dark', maxHistorySize: 50 }
};

export const CounterStore = {
  _state: null,

  _load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        this._state = {
          counters: Array.isArray(parsed.counters) ? parsed.counters : [],
          settings: parsed.settings || DEFAULT_STATE.settings
        };
      } else {
        this._state = JSON.parse(JSON.stringify(DEFAULT_STATE));
      }
    } catch {
      this._state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  },

  _save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(this._state));
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        return { quotaExceeded: true };
      }
      throw e;
    }
    return { quotaExceeded: false };
  },

  _ensureLoaded() {
    if (!this._state) this._load();
  },

  getAll() {
    this._ensureLoaded();
    return [...this._state.counters];
  },

  getById(id) {
    this._ensureLoaded();
    return this._state.counters.find(c => c.id === id) || null;
  },

  getSettings() {
    this._ensureLoaded();
    return { ...this._state.settings };
  },

  create({ name, step = 1, min = null, max = null } = {}) {
    this._ensureLoaded();
    const safeName = Utils.sanitizeName(name);
    const nameValidation = Utils.validateCounterName(safeName);
    if (!nameValidation.valid) return { success: false, error: nameValidation.error };

    if (this._state.counters.some(c => c.name === safeName)) {
      return { success: false, error: 'A counter with this name already exists' };
    }

    const stepNum = parseInt(step, 10) || 1;
    const minNum = Utils.parseOptionalInt(min);
    const maxNum = Utils.parseOptionalInt(max);
    const limitsValidation = Utils.validateLimits(minNum, maxNum);
    if (!limitsValidation.valid) return { success: false, error: limitsValidation.error };

    const now = new Date().toISOString();
    const counter = {
      id: Utils.generateId(),
      name: safeName,
      value: 0,
      step: stepNum,
      min: minNum,
      max: maxNum,
      createdAt: now,
      updatedAt: now
    };

    this._state.counters.push(counter);
    const saveResult = this._save();
    return { success: true, counter, ...saveResult };
  },

  increment(id) {
    this._ensureLoaded();
    const idx = this._state.counters.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Counter not found' };

    const counter = this._state.counters[idx];
    const newValue = counter.value + counter.step;

    if (counter.max !== null && newValue > counter.max) {
      return { success: false, error: 'Maximum limit reached', counter };
    }

    const prevValue = counter.value;
    counter.value = newValue;
    counter.updatedAt = new Date().toISOString();
    const saveResult = this._save();
    return { success: true, counter: { ...counter }, prevValue, ...saveResult };
  },

  decrement(id) {
    this._ensureLoaded();
    const idx = this._state.counters.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Counter not found' };

    const counter = this._state.counters[idx];
    const newValue = counter.value - counter.step;

    if (counter.min !== null && newValue < counter.min) {
      return { success: false, error: 'Minimum limit reached', counter };
    }

    const prevValue = counter.value;
    counter.value = newValue;
    counter.updatedAt = new Date().toISOString();
    const saveResult = this._save();
    return { success: true, counter: { ...counter }, prevValue, ...saveResult };
  },

  reset(id) {
    this._ensureLoaded();
    const idx = this._state.counters.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Counter not found' };

    const counter = this._state.counters[idx];
    const prevValue = counter.value;
    counter.value = 0;
    counter.updatedAt = new Date().toISOString();
    const saveResult = this._save();
    return { success: true, counter: { ...counter }, prevValue, ...saveResult };
  },

  update(id, patch) {
    this._ensureLoaded();
    const idx = this._state.counters.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Counter not found' };

    const counter = this._state.counters[idx];

    if (patch.name !== undefined) {
      const safeName = Utils.sanitizeName(patch.name);
      const nameValidation = Utils.validateCounterName(safeName);
      if (!nameValidation.valid) return { success: false, error: nameValidation.error };
      const conflict = this._state.counters.find(c => c.name === safeName && c.id !== id);
      if (conflict) return { success: false, error: 'A counter with this name already exists' };
      counter.name = safeName;
    }

    if (patch.value !== undefined) counter.value = parseInt(patch.value, 10);
    if (patch.step !== undefined) counter.step = parseInt(patch.step, 10) || 1;
    if ('min' in patch) counter.min = Utils.parseOptionalInt(patch.min);
    if ('max' in patch) counter.max = Utils.parseOptionalInt(patch.max);

    counter.updatedAt = new Date().toISOString();
    const saveResult = this._save();
    return { success: true, counter: { ...counter }, ...saveResult };
  },

  delete(id) {
    this._ensureLoaded();
    const idx = this._state.counters.findIndex(c => c.id === id);
    if (idx === -1) return { success: false, error: 'Counter not found' };

    this._state.counters.splice(idx, 1);
    const saveResult = this._save();
    return { success: true, ...saveResult };
  },

  updateSettings(patch) {
    this._ensureLoaded();
    this._state.settings = { ...this._state.settings, ...patch };
    return this._save();
  },

  export() {
    this._ensureLoaded();
    return JSON.stringify({
      counters: this._state.counters,
      settings: this._state.settings,
      exportedAt: new Date().toISOString(),
      version: '1.0'
    }, null, 2);
  },

  import(json) {
    try {
      const data = JSON.parse(json);
      if (!Array.isArray(data.counters)) {
        return { success: false, error: 'Invalid format: missing counters array' };
      }
      const valid = data.counters.filter(c =>
        c.id && c.name && typeof c.value === 'number'
      );
      this._ensureLoaded();
      valid.forEach(c => {
        if (!this._state.counters.find(existing => existing.id === c.id)) {
          this._state.counters.push({
            id: c.id,
            name: Utils.sanitizeName(c.name),
            value: parseInt(c.value, 10) || 0,
            step: parseInt(c.step, 10) || 1,
            min: Utils.parseOptionalInt(c.min),
            max: Utils.parseOptionalInt(c.max),
            createdAt: c.createdAt || new Date().toISOString(),
            updatedAt: new Date().toISOString()
          });
        }
      });
      this._save();
      return { success: true, count: valid.length };
    } catch {
      return { success: false, error: 'Invalid JSON file. Please use an exported DigitTally file.' };
    }
  }
};
