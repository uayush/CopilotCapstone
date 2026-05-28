// history.js — Undo/redo history stack for DigitTally

import { Utils } from './utils.js';

const HISTORY_KEY = 'digitTally_history';
const MAX_SIZE = 50;

export const History = {
  _data: [],

  _load() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      this._data = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(this._data)) this._data = [];
    } catch {
      this._data = [];
    }
  },

  _save() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(this._data));
    } catch (e) {
      if (e.name === 'QuotaExceededError') {
        this._data = this._data.slice(-Math.floor(MAX_SIZE / 2));
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(this._data)); } catch {}
      }
    }
  },

  push(action) {
    this._load();
    const entry = {
      id: Utils.generateId(),
      ...action,
      timestamp: new Date().toISOString()
    };
    this._data.push(entry);
    if (this._data.length > MAX_SIZE) {
      this._data = this._data.slice(-MAX_SIZE);
    }
    this._save();
    return entry;
  },

  pop() {
    this._load();
    if (!this._data.length) return null;
    const entry = this._data.pop();
    this._save();
    return entry;
  },

  peek() {
    this._load();
    return this._data.length ? this._data[this._data.length - 1] : null;
  },

  getAll() {
    this._load();
    return [...this._data].reverse();
  },

  getLast(n = 10) {
    this._load();
    return [...this._data].reverse().slice(0, n);
  },

  clear() {
    this._data = [];
    try { localStorage.removeItem(HISTORY_KEY); } catch {}
  },

  canUndo() {
    this._load();
    return this._data.length > 0;
  }
};
