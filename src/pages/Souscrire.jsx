import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import Field from '../components/showcase/Field'
import Consent from '../components/showcase/Consent'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { useRegion } from '../context/RegionContext'
import { TARGETS, PLANS, getPlan, getTarget, formatPrice, targetOfPlan } from '../data/pricing'
import { apiEnabled, postJson } from '../lib/api'

/**
 * Purchase form.
 *
 * Trello [Site] R91Dk6yc : « Formulaire achat chirurgiens : champ
 *   n° d'enregistrement à l'ordre (format libre) » → free-text input, no mask,
 *   no pattern constraint.
 * Trello [Site] Hshtp7o6 : « Formulaire achat labo/centre : champ SIRET »
 *   → shown for the laboratoire and centre-dentaire profiles only.
 * Trello [Site] XKwav4T8 : « Maintenir stripe + PayPal » → both methods are
 *   offered and are the only two accepted (see the CGV, article 4).
 * Trello [Site] gxu0mvHn : GDPR consent boxes, see components/showcase/Consent.
 *
 * Posts to POST /api/subscribe when VITE_API_URL is configured (see src/lib/api);
 * the backend re-validates the profile-specific rules (order number vs SIRET,
 * plan availability). Without an API origin the form validates, shows the running
 * total in the visitor's HT/TTC mode and confirms locally.
 */
const EMPTY = {
  firstname: '', lastname: '', email: '', phone: '',
  structure: '', ordre: '', siret: '', vat: '',
  address: '', zip: '', city: '', country: 'France',
}

/** SIRET is 14 digits — the register number is deliberately unconstrained. */
const SIRET_PATTERN = '[0-9\\s]{14,20}'

function StepTitle({ n, children }) {
  return (
    <h2 className="mb-4 flex items-center gap-2.5 font-ui text-base font-semibold text-graphite">
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-sage text-[11px] font-bold text-white">{n}</span>
      {children}
    </h2>
  )
}

function Choice({ active, onClick, title, sub, icon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-start gap-3 rounded-da border p-4 text-left transition-all duration-200 ${
        active ? 'border-[1.5px] border-sage bg-sage-light shadow-da-xs' : 'border-line-soft bg-white hover:border-sage-mid'
      }`}
    >
      <span className="text-xl leading-none" aria-hidden>{icon}</span>
      <span>
        <span className="block font-ui text-sm font-semibold text-graphite">{title}</span>
        {sub && <span className="mt-0.5 block text-xs leading-[1.55] text-graphite-light">{sub}</span>}
      </span>
    </button>
  )
}

export default function Souscrire() {
  const { tx, lang } = useLang()
  const { vatMode, vatKey } = useRegion()
  const [params] = useSearchParams()

  const initialPlan = getPlan(params.get('plan'))
  const [targetSlug, setTargetSlug] = useState(
    initialPlan ? targetOfPlan(initialPlan.n).slug : TARGETS[0].slug,
  )
  const [planNumber, setPlanNumber] = useState(initialPlan?.n ?? null)
  const [payment, setPayment] = useState('card')
  const [form, setForm] = useState(EMPTY)
  const [terms, setTerms] = useState(false)
  const [news, setNews] = useState(false)
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)

  const target = getTarget(targetSlug) ?? TARGETS[0]
  const availablePlans = useMemo(() => PLANS.filter((p) => target.plans.includes(p.n)), [target])
  const plan = availablePlans.find((p) => p.n === planNumber) ?? null

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  function pickTarget(slug) {
    setTargetSlug(slug)
    setPlanNumber(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!plan) return
    setBusy(true)
    setErr(false)
    try {
      const payload = {
        target: target.slug,
        plan: plan.n,
        vatMode,
        payment,
        newsletter: news,
        terms,
        ...form,
      }
      if (apiEnabled()) {
        await postJson('/api/subscribe', payload)
      }
      setSent(true)
    } catch {
      setErr(true)
    } finally {
      setBusy(false)
    }
  }

  if (sent) {
    return (
      <>
        <PageHeader crumb={tx('sub.crumb')} title={tx('sub.title')} sub={tx('sub.sub')} />
        <section className="da-section bg-offw">
          <div className="da-container">
            <div className="mx-auto max-w-[520px] rounded-da-lg border border-line-soft bg-white p-10 text-center shadow-da-xs">
              <div className="mb-4 text-5xl" aria-hidden>✅</div>
              <h2 className="mb-2 font-ui text-xl font-semibold text-graphite">{tx('sub.sent.h')}</h2>
              <p className="mb-6 text-sm leading-[1.7] text-graphite-light">{tx('sub.sent.p')}</p>
              <button
                type="button"
                onClick={() => { setSent(false); setForm(EMPTY); setTerms(false); setNews(false) }}
                className="da-btn-outline"
              >
                {tx('sub.sent.again')}
              </button>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHeader crumb={tx('sub.crumb')} title={tx('sub.title')} sub={tx('sub.sub')} />

      <section className="da-section bg-offw">
        <form onSubmit={handleSubmit} className="da-container grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:items-start">
          <div className="flex flex-col gap-5">
            {/* 1 — profil */}
            <Reveal>
              <div className="rounded-da-lg border border-line-soft bg-white p-6 md:p-7">
                <StepTitle n={1}>{tx('sub.step1')}</StepTitle>
                <div className="grid gap-3 sm:grid-cols-3">
                  {TARGETS.map((t) => (
                    <Choice
                      key={t.slug}
                      icon={t.icon}
                      active={t.slug === targetSlug}
                      onClick={() => pickTarget(t.slug)}
                      title={tx(`offers.${t.slug}.name`)}
                      sub={tx(`offers.${t.slug}.sub`)}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 2 — formule */}
            <Reveal delay={0.05}>
              <div className="rounded-da-lg border border-line-soft bg-white p-6 md:p-7">
                <StepTitle n={2}>{tx('sub.step2')}</StepTitle>
                <div className="grid gap-3 sm:grid-cols-2">
                  {availablePlans.map((p) => (
                    <Choice
                      key={p.n}
                      icon="€"
                      active={p.n === planNumber}
                      onClick={() => setPlanNumber(p.n)}
                      title={tx(`pricing.p${p.n}.name`)}
                      sub={`${formatPrice(p, vatMode, lang)} € ${tx(vatKey)}${tx('pricing.mo')} — ${tx(`pricing.p${p.n}.desc`)}`}
                    />
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 3 — coordonnées */}
            <Reveal delay={0.1}>
              <div className="rounded-da-lg border border-line-soft bg-white p-6 md:p-7">
                <StepTitle n={3}>{tx('sub.step3')}</StepTitle>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={tx('sub.f.firstname')} required autoComplete="given-name" value={form.firstname} onChange={set('firstname')} />
                  <Field label={tx('sub.f.lastname')} required autoComplete="family-name" value={form.lastname} onChange={set('lastname')} />
                  <Field label={tx('sub.f.email')} type="email" required autoComplete="email" value={form.email} onChange={set('email')} />
                  <Field label={tx('sub.f.phone')} type="tel" required autoComplete="tel" value={form.phone} onChange={set('phone')} />

                  <Field
                    label={tx('sub.f.structure')}
                    required
                    autoComplete="organization"
                    className="sm:col-span-2"
                    value={form.structure}
                    onChange={set('structure')}
                  />

                  {/* Champ d'identification conditionnel — tickets R91Dk6yc / Hshtp7o6 */}
                  {target.idField === 'ordre' ? (
                    <Field
                      key="ordre"
                      label={tx('sub.f.ordre')}
                      help={tx('sub.f.ordre.help')}
                      required
                      inputMode="text"
                      className="sm:col-span-2"
                      value={form.ordre}
                      onChange={set('ordre')}
                    />
                  ) : (
                    <Field
                      key="siret"
                      label={tx('sub.f.siret')}
                      help={tx('sub.f.siret.help')}
                      required
                      inputMode="numeric"
                      pattern={SIRET_PATTERN}
                      className="sm:col-span-2"
                      value={form.siret}
                      onChange={set('siret')}
                    />
                  )}

                  <Field
                    label={tx('sub.f.vat')}
                    help={tx('sub.f.vat.help')}
                    optional
                    className="sm:col-span-2"
                    value={form.vat}
                    onChange={set('vat')}
                  />

                  <Field
                    label={tx('sub.f.address')}
                    required
                    autoComplete="street-address"
                    className="sm:col-span-2"
                    value={form.address}
                    onChange={set('address')}
                  />
                  <Field label={tx('sub.f.zip')} required autoComplete="postal-code" value={form.zip} onChange={set('zip')} />
                  <Field label={tx('sub.f.city')} required autoComplete="address-level2" value={form.city} onChange={set('city')} />
                  <Field
                    label={tx('sub.f.country')}
                    required
                    autoComplete="country-name"
                    className="sm:col-span-2"
                    value={form.country}
                    onChange={set('country')}
                  />
                </div>
              </div>
            </Reveal>

            {/* 4 — paiement (Stripe + PayPal, ticket XKwav4T8) */}
            <Reveal delay={0.15}>
              <div className="rounded-da-lg border border-line-soft bg-white p-6 md:p-7">
                <StepTitle n={4}>{tx('sub.step4')}</StepTitle>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Choice
                    icon="💳"
                    active={payment === 'card'}
                    onClick={() => setPayment('card')}
                    title={tx('sub.pay.card')}
                    sub={tx('sub.pay.card.sub')}
                  />
                  <Choice
                    icon="🅿️"
                    active={payment === 'paypal'}
                    onClick={() => setPayment('paypal')}
                    title={tx('sub.pay.paypal')}
                    sub={tx('sub.pay.paypal.sub')}
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Récapitulatif */}
          <Reveal delay={0.1}>
            <aside className="rounded-da-lg border border-line-soft bg-white p-6 lg:sticky lg:top-[92px]">
              <h2 className="mb-4 font-ui text-base font-semibold text-graphite">{tx('sub.recap')}</h2>

              {plan ? (
                <>
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-[1.2px] text-graphite-light">
                    {tx(`offers.${target.slug}.name`)}
                  </div>
                  <div className="mb-3 font-ui text-sm font-semibold text-graphite">{tx(`pricing.p${plan.n}.name`)}</div>

                  <div className="mb-3.5 h-px bg-line-soft" />

                  <div className="flex items-end justify-between">
                    <span className="text-[13px] text-graphite-light">{tx('sub.total')}</span>
                    <span className="font-ui text-[26px] font-bold leading-none text-graphite">
                      <sup className="align-super text-xs font-normal text-graphite-mid">€</sup>
                      {formatPrice(plan, vatMode, lang)}
                      <span className="text-xs font-normal text-graphite-light">{tx('pricing.mo')}</span>
                    </span>
                  </div>
                  <div className="mt-1 text-right text-[11px] font-semibold uppercase tracking-[.6px] text-sage">{tx(vatKey)}</div>
                  <p className="mt-2 text-xs leading-[1.55] text-graphite-light">
                    {vatMode === 'ttc' ? tx('pricing.vat.note.ttc') : tx('pricing.vat.note.ht')}
                  </p>
                </>
              ) : (
                <p className="rounded-da bg-offw px-3.5 py-3 text-[13px] text-graphite-light">{tx('sub.noplan')}</p>
              )}

              <div className="mt-5">
                <Consent cgv={terms} onCgv={setTerms} news={news} onNews={setNews} />
              </div>

              {err && (
                <p role="alert" className="mt-4 rounded-da bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                  {tx('sub.error')}
                </p>
              )}

              <button type="submit" disabled={!plan || busy} className="da-btn-primary mt-4 w-full disabled:opacity-50">
                {tx('sub.submit')}
              </button>

              <ul className="mt-4 flex flex-col gap-1.5 text-xs text-graphite-light">
                <li>✓ {tx('sub.reassure1')}</li>
                <li>✓ {tx('sub.reassure2')}</li>
                <li>✓ {tx('sub.reassure3')}</li>
              </ul>
            </aside>
          </Reveal>
        </form>
      </section>
    </>
  )
}
