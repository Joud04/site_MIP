import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from '../app.js'
import { createNotifier } from '../lib/notify.js'

// A silent logger so the test output stays clean.
const notifier = createNotifier({ logger: { log() {} } })
let server
let base

before(async () => {
  server = createApp({ notifier })
  await new Promise((resolve) => server.listen(0, resolve))
  base = `http://localhost:${server.address().port}`
})

after(() => server.close())

function post(path, body) {
  return fetch(`${base}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
}

test('GET /api/health → 200 ok', async () => {
  const res = await fetch(`${base}/api/health`)
  assert.equal(res.status, 200)
  const json = await res.json()
  assert.equal(json.status, 'ok')
})

test('POST /api/contact valid → 201 with receipt', async () => {
  const res = await post('/api/contact', {
    name: 'Camille Roy',
    practice: 'Cabinet des Lilas',
    email: 'camille@example.com',
    subject: 'demo',
    message: 'Bonjour',
    terms: true,
    newsletter: false,
  })
  assert.equal(res.status, 201)
  const json = await res.json()
  assert.equal(json.ok, true)
  assert.equal(json.receipt.delivered, true)
})

test('POST /api/contact invalid → 400 with field errors', async () => {
  const res = await post('/api/contact', { name: 'x', email: 'bad', terms: false })
  assert.equal(res.status, 400)
  const json = await res.json()
  assert.equal(json.ok, false)
  assert.ok(json.errors.email)
})

test('POST /api/subscribe valid (centre-dentaire) → 201', async () => {
  const res = await post('/api/subscribe', {
    target: 'centre-dentaire',
    plan: 4,
    vatMode: 'ttc',
    payment: 'card',
    firstname: 'Alex',
    lastname: 'Martin',
    email: 'alex@centre.com',
    structure: 'Centre Dentaire Nord',
    siret: '12345678901234',
    address: '3 place du Marché',
    zip: '59000',
    city: 'Lille',
    country: 'France',
    terms: true,
  })
  assert.equal(res.status, 201)
  const json = await res.json()
  assert.equal(json.ok, true)
})

test('POST /api/subscribe invalid → 400', async () => {
  const res = await post('/api/subscribe', { target: 'praticien', plan: 99, terms: false })
  assert.equal(res.status, 400)
  const json = await res.json()
  assert.equal(json.ok, false)
})

test('unknown route → 404', async () => {
  const res = await fetch(`${base}/api/nope`)
  assert.equal(res.status, 404)
})

test('malformed JSON → 400', async () => {
  const res = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{ not json',
  })
  assert.equal(res.status, 400)
})
