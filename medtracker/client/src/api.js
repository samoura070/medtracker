/*
 * api.js — every call to the backend lives here, keeping components UI-focused.
 */

const BASE = '/api';

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function getMeds() {
  return fetch(`${BASE}/meds`).then(handle);
}

export function getToday() {
  return fetch(`${BASE}/today`).then(handle);
}

export function getStats() {
  return fetch(`${BASE}/stats`).then(handle);
}

export function addMed(med) {
  return fetch(`${BASE}/meds`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(med),
  }).then(handle);
}

export function deleteMed(id) {
  return fetch(`${BASE}/meds/${id}`, { method: 'DELETE' }).then(handle);
}

export function markTaken(id, time) {
  return fetch(`${BASE}/meds/${id}/taken`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ time }),
  }).then(handle);
}
