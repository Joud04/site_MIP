// Zero-dependency public API for the MIP showcase site.
//
// Endpoints:
//   GET  /api/health     → liveness probe
//   POST /api/contact    → contact / demo-request form
//   POST /api/subscribe  → purchase / subscription form
//
// Built on Node's core `http` module — no framework, no external deps. The
// handler is exported via `createApp()` so tests can start it on an ephemeral
// port and drive it with `fetch`.

import http from 'node:http'
import { validateContact, validateSubscribe } from './lib/validation.js'
import { createNotifier } from './lib/notify.js'

const MAX_BODY = 64 * 1024 // 64 KB — reject oversized payloads before buffering more

function send(res, status, obj) {
  const body = JSON.stringify(obj)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

function applyCors(res, origin) {
  res.setHeader('Access-Control-Allow-Origin', origin || '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  res.setHeader('Vary', 'Origin')
}

/** Reads and JSON-parses the request body, enforcing the size cap. */
function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    req.on('data', (c) => {
      size += c.length
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('payload too large'), { status: 413 }))
        req.destroy()
        return
      }
      chunks.push(c)
    })
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw) return resolve({})
      try {
        resolve(JSON.parse(raw))
      } catch {
        reject(Object.assign(new Error('invalid JSON body'), { status: 400 }))
      }
    })
    req.on('error', reject)
  })
}

/**
 * Builds the HTTP server.
 * @param {object} [opts]
 * @param {ReturnType<typeof createNotifier>} [opts.notifier]
 * @param {string} [opts.allowOrigin]  value for Access-Control-Allow-Origin
 */
export function createApp({ notifier = createNotifier(), allowOrigin } = {}) {
  return http.createServer(async (req, res) => {
    applyCors(res, allowOrigin)

    if (req.method === 'OPTIONS') {
      res.writeHead(204)
      return res.end()
    }

    const url = new URL(req.url, 'http://localhost')
    const route = `${req.method} ${url.pathname}`

    if (route === 'GET /api/health') {
      return send(res, 200, { status: 'ok', service: 'mip-site-api' })
    }

    try {
      if (route === 'POST /api/contact') {
        const { ok, errors, data } = validateContact(await readJson(req))
        if (!ok) return send(res, 400, { ok: false, errors })
        const receipt = await notifier.notify('contact', data)
        return send(res, 201, { ok: true, message: 'contact received', receipt })
      }

      if (route === 'POST /api/subscribe') {
        const { ok, errors, data } = validateSubscribe(await readJson(req))
        if (!ok) return send(res, 400, { ok: false, errors })
        const receipt = await notifier.notify('subscribe', data)
        return send(res, 201, { ok: true, message: 'subscription received', receipt })
      }
    } catch (err) {
      return send(res, err.status || 500, { ok: false, error: err.message })
    }

    return send(res, 404, { ok: false, error: 'not found' })
  })
}
