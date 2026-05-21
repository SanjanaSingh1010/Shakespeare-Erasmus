/**
 * gardenStore.js
 * ─────────────────────────────────────────────────────────────
 * Lightweight, localStorage-backed store for garden entries.
 *
 * REAL-TIME UPDATE MECHANISM
 * Every write dispatches a CustomEvent('garden-updated') on window.
 * Any component that calls listenForUpdates() will re-render with
 * fresh data without polling.
 *
 * BACKEND INTEGRATION POINTS (search for "// API:")
 * When the REST / WebSocket API is ready, replace the localStorage
 * calls inside addEntry() and getEntries() with fetch/axios/socket
 * equivalents. The event system stays the same.
 * ─────────────────────────────────────────────────────────────
 */

const STORAGE_KEY = 'shakespeare_garden_entries';
const EVENT_NAME  = 'garden-updated';

/* ── Helpers ── */
function readRaw() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function writeRaw(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function broadcast() {
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

/* ── Public API ── */

/**
 * Add a new garden entry.
 * API: await fetch('/api/legacy', { method:'POST', body: JSON.stringify(entry) })
 */
export function addEntry({ name, message, flowerType, plantedAt }) {
  const entries = readRaw();
  const newEntry = {
    id:         `entry-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,
    name:       name.trim(),
    message:    message.trim(),
    flowerType: flowerType,
    plantedAt:  plantedAt || new Date().toISOString(),
  };
  entries.unshift(newEntry); // newest first
  writeRaw(entries);
  broadcast();
  return newEntry;
}

/**
 * Get all garden entries sorted newest → oldest.
 * API: return await fetch('/api/legacy').then(r => r.json())
 */
export function getEntries() {
  return readRaw().sort((a, b) => new Date(b.plantedAt) - new Date(a.plantedAt));
}

/**
 * Real-time statistics derived from entries.
 * API: return await fetch('/api/legacy/stats').then(r => r.json())
 */
export function getStats(entries) {
  const now   = new Date();
  const today = entries.filter(e => {
    const d = new Date(e.plantedAt);
    return d.getFullYear() === now.getFullYear() &&
           d.getMonth()    === now.getMonth()    &&
           d.getDate()     === now.getDate();
  }).length;
  return {
    total:  entries.length,
    today:  today,
    people: new Set(entries.map(e => e.name.toLowerCase())).size,
  };
}

/**
 * Subscribe to real-time updates. Returns an unsubscribe function.
 * Usage:
 *   const unsub = listenForUpdates(() => setEntries(getEntries()));
 *   return () => unsub();          // cleanup in useEffect
 */
export function listenForUpdates(callback) {
  window.addEventListener(EVENT_NAME, callback);
  return () => window.removeEventListener(EVENT_NAME, callback);
}

/**
 * Check if a specific entry (by id) already exists in the store.
 * Used by Step3 to prevent double-writes on re-render.
 */
export function entryExists(id) {
  return readRaw().some(e => e.id === id);
}
