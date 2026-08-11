// Thin client for the public site API (server/).
//
// The base URL comes from VITE_API_URL at build time. When it is empty (the
// default for the static-only build), `apiEnabled()` is false and the forms
// keep their local-confirmation behaviour — so the static Render deploy is
// unaffected until an API origin is configured.

const BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

/** True when an API origin is configured and posts should be sent. */
export function apiEnabled() {
  return BASE !== ''
}

/**
 * POSTs a JSON payload and returns the parsed response.
 * Throws an Error (with `.status` and `.errors`) on a non-2xx response.
 */
export async function postJson(path, payload) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const err = new Error(data.error || 'request failed')
    err.status = res.status
    err.errors = data.errors
    throw err
  }
  return data
}
