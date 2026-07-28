/**
 * Single source of truth for the 5 plans, VAT handling and the per-target
 * product sheets.
 *
 * Trello [Site] eyNWXuDv : « Créer les pages de tarifs HT (n'existent pas :
 *   les 5 plans sont affichés uniquement en € mensuel) »
 * Trello [Site] VMyYd5Rz : « Fiche produit par tarif et par cible :
 *   praticien / labo de prothèse / centre dentaire »
 *
 * ⚠️ ASSOMPTION À CONFIRMER — the prices carried over from mip_da_v2.html
 * (65 / 90 / 65 / 130 / 200 €) are treated as **TTC**, so the price shown to a
 * French visitor is unchanged from the current live site and the HT figure is
 * derived from it. If the reference prices are in fact HT, flip PRICE_BASIS to
 * 'ht' below — nothing else in the codebase needs to change.
 */

/** French standard VAT rate applied to the SaaS subscription. */
export const VAT_RATE = 0.2

/** Which of the two figures the `price` field below expresses. */
export const PRICE_BASIS = 'ttc'

export const PLANS = [
  { n: 1, key: 'praticien', price: 65, best: false, off: [5] },
  { n: 2, key: 'praticien-plus', price: 90, best: true, off: [] },
  { n: 3, key: 'laboratoire', price: 65, best: false, off: [] },
  { n: 4, key: 'centre', price: 130, best: false, off: [] },
  { n: 5, key: 'centre-plus', price: 200, best: false, off: [] },
]

/** @param {{price:number}} plan @param {'ht'|'ttc'} mode */
export function priceOf(plan, mode) {
  if (mode === PRICE_BASIS) return plan.price
  return mode === 'ht' ? plan.price / (1 + VAT_RATE) : plan.price * (1 + VAT_RATE)
}

/** Formats a plan price for display — whole euros stay whole, cents show 2 digits. */
export function formatPrice(plan, mode, lang = 'fr') {
  const value = priceOf(plan, mode)
  const decimals = Number.isInteger(value) ? 0 : 2
  return new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : lang, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/**
 * Product sheets — one per commercial target.
 * `plans` lists the plan numbers offered to that target.
 */
export const TARGETS = [
  {
    slug: 'praticien',
    icon: '🦷',
    plans: [1, 2],
    /** Field required on the purchase form for this target (ticket R91Dk6yc / Hshtp7o6). */
    idField: 'ordre',
  },
  {
    slug: 'laboratoire',
    icon: '🔬',
    plans: [3],
    idField: 'siret',
  },
  {
    slug: 'centre-dentaire',
    icon: '🏥',
    plans: [4, 5],
    idField: 'siret',
  },
]

export function getTarget(slug) {
  return TARGETS.find((t) => t.slug === slug) ?? null
}

/** Which product sheet a given plan number belongs to. */
export function targetOfPlan(n) {
  return TARGETS.find((t) => t.plans.includes(n)) ?? TARGETS[0]
}

export function getPlan(n) {
  return PLANS.find((p) => p.n === Number(n)) ?? null
}

export function plansOf(target) {
  return PLANS.filter((p) => target.plans.includes(p.n))
}
