import { Link } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { useRegion } from '../context/RegionContext'
import { TARGETS, plansOf, formatPrice } from '../data/pricing'
import { getOffer } from '../data/offers'

/** Index of the per-target product sheets — Trello [Site] VMyYd5Rz. */
export default function Offres() {
  const { tx, lang } = useLang()
  const { vatMode, vatKey } = useRegion()

  return (
    <>
      <PageHeader crumb={tx('offers.tag')} title={tx('offers.h2')} sub={tx('offers.intro')} />

      <section className="da-section bg-offw">
        <div className="da-container grid gap-5 md:grid-cols-3">
          {TARGETS.map((t, i) => {
            const offer = getOffer(lang, t.slug)
            const plans = plansOf(t)
            const from = plans.reduce((min, p) => (p.price < min.price ? p : min), plans[0])

            return (
              <Reveal key={t.slug} delay={i * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-da-lg border border-line-soft bg-white p-7 transition-shadow duration-200 hover:shadow-da-md">
                  <span className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-sage-light text-[28px]" aria-hidden>
                    {t.icon}
                  </span>

                  <h2 className="mb-1 font-ui text-lg font-semibold text-graphite">{tx(`offers.${t.slug}.name`)}</h2>
                  <p className="mb-4 text-xs leading-[1.6] text-graphite-light">{tx(`offers.${t.slug}.sub`)}</p>
                  <p className="mb-5 flex-1 text-[13px] leading-[1.75] text-graphite-light">{offer?.lead}</p>

                  <div className="mb-5 rounded-da bg-offw px-4 py-3">
                    <div className="font-ui text-[22px] font-bold leading-none text-graphite">
                      <sup className="align-super text-xs font-normal text-graphite-mid">€</sup>
                      {formatPrice(from, vatMode, lang)}
                      <span className="text-xs font-normal text-graphite-light">{tx('pricing.mo')}</span>
                    </div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[.6px] text-sage">{tx(vatKey)}</div>
                  </div>

                  <Link to={`/offres/${t.slug}`} className="da-btn-primary w-full text-center">
                    {tx('pricing.sheet')} →
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
