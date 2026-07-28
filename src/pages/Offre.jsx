import { Link, Navigate, useParams } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import VatToggle from '../components/showcase/VatToggle'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { useRegion } from '../context/RegionContext'
import { getTarget, plansOf, formatPrice } from '../data/pricing'
import { getOffer } from '../data/offers'

/**
 * Product sheet for one commercial target — Trello [Site] VMyYd5Rz :
 * « Fiche produit par tarif et par cible : praticien / labo de prothèse /
 *   centre dentaire ». Prices follow the visitor's HT/TTC mode.
 */
export default function Offre() {
  const { slug } = useParams()
  const { tx, lang } = useLang()
  const { vatMode, vatKey } = useRegion()

  const target = getTarget(slug)
  const offer = target ? getOffer(lang, slug) : null
  if (!target || !offer) return <Navigate to="/offres" replace />

  const plans = plansOf(target)

  return (
    <>
      <PageHeader crumb={tx(`offers.${target.slug}.name`)} title={tx(`offers.${target.slug}.name`)} sub={offer.lead}>
        <div className="flex flex-wrap gap-2">
          {offer.compliance.map((c) => (
            <span key={c} className="da-chip">{c}</span>
          ))}
        </div>
      </PageHeader>

      <section className="da-section bg-offw">
        <div className="da-container grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 font-ui text-xl font-semibold text-graphite">{tx('offer.needs')}</h2>
            <ul className="flex flex-col gap-3">
              {offer.needs.map((n) => (
                <li key={n} className="flex items-start gap-2.5 text-sm leading-[1.7] text-graphite-light">
                  <span className="mt-1 shrink-0 text-sage" aria-hidden>◆</span>
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mb-4 font-ui text-xl font-semibold text-graphite">{tx('offer.included')}</h2>
            <ul className="flex flex-col gap-3">
              {offer.included.map((n) => (
                <li key={n} className="flex items-start gap-2.5 text-sm leading-[1.7] text-graphite">
                  <span className="mt-px shrink-0 font-bold text-sage" aria-hidden>✓</span>
                  {n}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="da-section">
        <div className="da-container">
          <Reveal>
            <span className="da-tag">{tx('offer.plans')}</span>
            <VatToggle className="mt-4" />
          </Reveal>

          <div className={`mx-auto mt-8 grid gap-4 ${plans.length > 1 ? 'max-w-[720px] sm:grid-cols-2' : 'max-w-[360px]'}`}>
            {plans.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-da-lg bg-white p-6 ${
                    p.best ? 'border-[1.5px] border-sage' : 'border border-line-soft'
                  }`}
                >
                  <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-graphite-light">
                    {tx(`pricing.p${p.n}.name`)}
                  </div>
                  <div className="font-ui text-[30px] font-bold leading-none text-graphite">
                    <sup className="align-super text-sm font-normal text-graphite-mid">€</sup>
                    {formatPrice(p, vatMode, lang)}
                    <span className="text-xs font-normal text-graphite-light">{tx('pricing.mo')}</span>
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[.6px] text-sage">{tx(vatKey)}</div>
                  <p className="my-2 mb-4 text-xs leading-[1.6] text-graphite-light">{tx(`pricing.p${p.n}.desc`)}</p>

                  <ul className="mb-5 flex flex-1 flex-col gap-[7px]">
                    {[1, 2, 3, 4, 5].map((l) => {
                      const disabled = p.off.includes(l)
                      return (
                        <li key={l} className={`flex items-start gap-1.5 text-xs ${disabled ? 'text-graphite-light' : 'text-graphite'}`}>
                          <span className={`mt-px shrink-0 font-bold ${disabled ? 'text-line' : 'text-sage'}`} aria-hidden>
                            {disabled ? '—' : '✓'}
                          </span>
                          {tx(`pricing.p${p.n}.l${l}`)}
                        </li>
                      )
                    })}
                  </ul>

                  <Link to={`/souscrire?plan=${p.n}`} className="da-btn-primary mt-auto w-full text-center">
                    {tx('offer.cta')} →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-6 max-w-[560px] text-center text-xs leading-[1.7] text-graphite-light">{offer.note}</p>

          <div className="mt-8 text-center">
            <Link to="/offres" className="da-btn-outline">← {tx('offer.back')}</Link>
          </div>
        </div>
      </section>
    </>
  )
}
