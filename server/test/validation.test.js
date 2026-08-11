import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  validateContact,
  validateSubscribe,
  MESSAGE_MAX,
} from '../lib/validation.js'

test('contact: accepts a valid payload and sanitises it', () => {
  const { ok, errors, data } = validateContact({
    name: '  Camille Roy ',
    practice: 'Cabinet des Lilas',
    email: 'camille@example.com',
    phone: '+33612345678',
    subject: 'demo',
    message: 'Bonjour, je souhaite une démonstration.',
    terms: true,
    newsletter: true,
  })
  assert.equal(ok, true)
  assert.deepEqual(errors, {})
  assert.equal(data.name, 'Camille Roy') // trimmed
  assert.equal(data.newsletter, true)
})

test('contact: rejects bad email, missing practice, empty message, unaccepted terms', () => {
  const { ok, errors } = validateContact({
    name: 'Jo',
    practice: '',
    email: 'not-an-email',
    subject: 'demo',
    message: '',
    terms: false,
  })
  assert.equal(ok, false)
  assert.ok(errors.email)
  assert.ok(errors.practice)
  assert.ok(errors.message)
  assert.ok(errors.terms)
})

test('contact: rejects an over-long message', () => {
  const { ok, errors } = validateContact({
    name: 'Camille',
    practice: 'Cabinet',
    email: 'c@example.com',
    subject: 'support',
    message: 'x'.repeat(MESSAGE_MAX + 1),
    terms: true,
  })
  assert.equal(ok, false)
  assert.ok(errors.message)
})

test('contact: rejects an unknown subject', () => {
  const { ok, errors } = validateContact({
    name: 'Camille',
    practice: 'Cabinet',
    email: 'c@example.com',
    subject: 'spam',
    message: 'hello',
    terms: true,
  })
  assert.equal(ok, false)
  assert.ok(errors.subject)
})

test('subscribe (praticien): requires the free-text order number, not a SIRET', () => {
  const base = {
    target: 'praticien',
    plan: 1,
    vatMode: 'ttc',
    payment: 'card',
    firstname: 'Camille',
    lastname: 'Roy',
    email: 'camille@example.com',
    structure: 'Cabinet des Lilas',
    address: '1 rue de la Paix',
    zip: '75002',
    city: 'Paris',
    country: 'France',
    terms: true,
  }
  const missing = validateSubscribe({ ...base, ordre: '' })
  assert.equal(missing.ok, false)
  assert.ok(missing.errors.ordre)

  const okres = validateSubscribe({ ...base, ordre: 'RPPS 10101234567' })
  assert.equal(okres.ok, true)
  assert.equal(okres.data.ordre, 'RPPS 10101234567')
  assert.equal(okres.data.siret, '') // no siret for a practitioner
})

test('subscribe (laboratoire): requires a 14-digit SIRET and strips spaces', () => {
  const base = {
    target: 'laboratoire',
    plan: 3,
    vatMode: 'ht',
    payment: 'paypal',
    firstname: 'Alex',
    lastname: 'Martin',
    email: 'alex@labo.com',
    structure: 'Labo Dentaire SAS',
    address: '2 avenue du Test',
    zip: '69001',
    city: 'Lyon',
    country: 'France',
    terms: true,
  }
  const bad = validateSubscribe({ ...base, siret: '123' })
  assert.equal(bad.ok, false)
  assert.ok(bad.errors.siret)

  const okres = validateSubscribe({ ...base, siret: '123 456 789 01234' })
  assert.equal(okres.ok, true)
  assert.equal(okres.data.siret, '12345678901234')
})

test('subscribe: rejects a plan that does not belong to the target', () => {
  const { ok, errors } = validateSubscribe({
    target: 'laboratoire',
    plan: 5, // plan 5 belongs to centre-dentaire, not laboratoire
    vatMode: 'ht',
    payment: 'card',
    firstname: 'Alex',
    lastname: 'Martin',
    email: 'alex@labo.com',
    structure: 'Labo',
    siret: '12345678901234',
    address: 'x',
    zip: '1',
    city: 'y',
    terms: true,
  })
  assert.equal(ok, false)
  assert.ok(errors.plan)
})

test('subscribe: rejects invalid target, vatMode and payment', () => {
  const { ok, errors } = validateSubscribe({
    target: 'wizard',
    plan: 1,
    vatMode: 'gross',
    payment: 'bitcoin',
    firstname: 'A',
    lastname: 'B',
    email: 'x',
    terms: false,
  })
  assert.equal(ok, false)
  assert.ok(errors.target)
  assert.ok(errors.vatMode)
  assert.ok(errors.payment)
  assert.ok(errors.terms)
})
