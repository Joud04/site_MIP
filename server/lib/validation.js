// Pure, dependency-free validators for the public site forms.
//
// These mirror the front-end field rules so the API is the authoritative guard:
//  - Contact  (src/pages/Contact.jsx)   → validateContact
//  - Souscrire (src/pages/Souscrire.jsx) → validateSubscribe
//
// Every validator returns { ok, errors, data }. `data` is the sanitised,
// trimmed payload when ok===true, otherwise null. `errors` is a field→message
// map so the caller can return a 400 with per-field feedback.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const CONTACT_SUBJECTS = ['demo', 'quote', 'support', 'other']
export const MESSAGE_MAX = 1000
export const NAME_MIN = 2
export const NAME_MAX = 80

// Mirrors src/data/pricing.js TARGETS: which plans and which legal identifier
// each professional profile requires.
export const TARGETS = {
  praticien: { idField: 'ordre', plans: [1, 2] },
  laboratoire: { idField: 'siret', plans: [3] },
  'centre-dentaire': { idField: 'siret', plans: [4, 5] },
}
export const VAT_MODES = ['ht', 'ttc']
export const PAYMENTS = ['card', 'paypal']

/** Coerce any value to a trimmed string ('' for non-strings). */
function str(v) {
  return typeof v === 'string' ? v.trim() : ''
}

function isObject(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v)
}

/** Contact / demo-request form. */
export function validateContact(body) {
  const errors = {}
  const b = isObject(body) ? body : {}

  const name = str(b.name)
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    errors.name = `name must be ${NAME_MIN}-${NAME_MAX} characters`
  }

  const email = str(b.email)
  if (!EMAIL_RE.test(email)) errors.email = 'a valid email is required'

  const practice = str(b.practice)
  if (!practice) errors.practice = 'practice (cabinet) is required'

  const subject = str(b.subject)
  if (!CONTACT_SUBJECTS.includes(subject)) errors.subject = 'invalid subject'

  const message = str(b.message)
  if (message.length < 1) errors.message = 'message is required'
  else if (message.length > MESSAGE_MAX) errors.message = `message exceeds ${MESSAGE_MAX} characters`

  if (b.terms !== true) errors.terms = 'the privacy terms must be accepted'

  const phone = str(b.phone)
  const newsletter = b.newsletter === true

  const ok = Object.keys(errors).length === 0
  return {
    ok,
    errors,
    data: ok ? { name, email, practice, phone, subject, message, newsletter } : null,
  }
}

/** Purchase / subscription form. */
export function validateSubscribe(body) {
  const errors = {}
  const b = isObject(body) ? body : {}

  const target = str(b.target)
  const t = TARGETS[target]
  if (!t) errors.target = 'invalid target profile'

  const plan = Number(b.plan)
  if (!Number.isInteger(plan)) errors.plan = 'plan must be an integer'
  else if (t && !t.plans.includes(plan)) errors.plan = `plan ${plan} is not available for ${target}`

  const vatMode = str(b.vatMode)
  if (!VAT_MODES.includes(vatMode)) errors.vatMode = 'invalid VAT mode'

  const payment = str(b.payment)
  if (!PAYMENTS.includes(payment)) errors.payment = 'invalid payment method'

  const firstname = str(b.firstname)
  if (firstname.length < NAME_MIN || firstname.length > NAME_MAX) {
    errors.firstname = `firstname must be ${NAME_MIN}-${NAME_MAX} characters`
  }

  const lastname = str(b.lastname)
  if (lastname.length < NAME_MIN || lastname.length > NAME_MAX) {
    errors.lastname = `lastname must be ${NAME_MIN}-${NAME_MAX} characters`
  }

  const email = str(b.email)
  if (!EMAIL_RE.test(email)) errors.email = 'a valid email is required'

  const structure = str(b.structure)
  if (!structure) errors.structure = 'structure (organisation) is required'

  // Conditional legal identifier — free-text order number for practitioners,
  // 14-digit SIRET for laboratories and dental centres (Trello R91Dk6yc / Hshtp7o6).
  const ordre = str(b.ordre)
  const siretRaw = str(b.siret)
  const siret = siretRaw.replace(/\s/g, '')
  if (t && t.idField === 'ordre') {
    if (!ordre) errors.ordre = 'order registration number is required'
  } else if (t && t.idField === 'siret') {
    if (!/^\d{14}$/.test(siret)) errors.siret = 'SIRET must be 14 digits'
  }

  const address = str(b.address)
  if (!address) errors.address = 'address is required'
  const zip = str(b.zip)
  if (!zip) errors.zip = 'postal code is required'
  const city = str(b.city)
  if (!city) errors.city = 'city is required'
  const country = str(b.country) || 'France'

  if (b.terms !== true) errors.terms = 'the terms of sale must be accepted'

  const phone = str(b.phone)
  const vat = str(b.vat)
  const newsletter = b.newsletter === true

  const ok = Object.keys(errors).length === 0
  return {
    ok,
    errors,
    data: ok
      ? {
          target,
          plan,
          vatMode,
          payment,
          firstname,
          lastname,
          email,
          phone,
          structure,
          ordre: t.idField === 'ordre' ? ordre : '',
          siret: t.idField === 'siret' ? siret : '',
          vat,
          address,
          zip,
          city,
          country,
          newsletter,
        }
      : null,
  }
}
