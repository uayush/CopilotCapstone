// utils.js — Pure helper functions for DigitTally

export const Utils = {
  generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    // RFC 4122-compliant fallback using getRandomValues
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, c =>
      (c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))).toString(16)
    );
  },

  formatTimestamp(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString(undefined, {
        month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      });
    } catch {
      return iso;
    }
  },

  relativeTime(iso) {
    if (!iso) return '';
    const seconds = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
    if (seconds < 10) return 'just now';
    if (seconds < 60) return `${seconds}s ago`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    return `${Math.floor(seconds / 3600)}h ago`;
  },

  validateCounterName(s) {
    const trimmed = String(s || '').trim();
    if (!trimmed) return { valid: false, error: 'Name is required' };
    if (trimmed.length > 30) return { valid: false, error: 'Name must be 30 characters or less' };
    return { valid: true };
  },

  validateStep(n) {
    const v = parseInt(n, 10);
    if (isNaN(v) || v < 1) return { valid: false, error: 'Step must be a positive integer (≥ 1)' };
    return { valid: true };
  },

  validateLimits(min, max) {
    const hasMin = min !== null && min !== '' && min !== undefined;
    const hasMax = max !== null && max !== '' && max !== undefined;
    if (hasMin && isNaN(parseInt(min, 10))) return { valid: false, error: 'Minimum must be a number' };
    if (hasMax && isNaN(parseInt(max, 10))) return { valid: false, error: 'Maximum must be a number' };
    if (hasMin && hasMax && parseInt(max, 10) <= parseInt(min, 10)) {
      return { valid: false, error: 'Maximum must be greater than minimum' };
    }
    return { valid: true };
  },

  clamp(value, min, max) {
    if (min !== null && value < min) return min;
    if (max !== null && value > max) return max;
    return value;
  },

  sanitizeName(s) {
    return String(s || '').trim().replace(/<[^>]*>/g, '').slice(0, 30);
  },

  parseOptionalInt(val) {
    if (val === null || val === undefined || val === '') return null;
    const n = parseInt(val, 10);
    return isNaN(n) ? null : n;
  }
};
