const STORAGE_PREFIX = 'nexora_demo_v1_';

export function loadEntries(key) {
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveEntry(key, entry) {
  try {
    const existing = loadEntries(key);
    const record = {
      id: `${key}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      submittedAt: new Date().toISOString(),
      ...entry,
    };
    const updated = [record, ...existing].slice(0, 50);
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(updated));
    return { ok: true, record, count: updated.length };
  } catch (error) {
    return { ok: false, error: error?.message || 'Unable to save locally.' };
  }
}

export function clearEntries(key) {
  try {
    window.localStorage.removeItem(STORAGE_PREFIX + key);
    return true;
  } catch {
    return false;
  }
}
