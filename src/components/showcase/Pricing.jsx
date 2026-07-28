import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import Rich from './Rich'
import VatToggle from './VatToggle'
import { useLang } from '../../i18n/LanguageContext'
import { useRegion } from '../../context/RegionContext'
import { PLANS, formatPrice, targetOfPlan } from '../../data/pricing'

/**
 * 5 plans, prices from mip_da_v2.html / mip_multilang.html.
 *
 * Trello [Site] eyNWXuDv — the price is now rendered in HT **or** TTC, driven
 * by the region detected at first load and switchable by the visitor.
 * Trello [Site] VMyYd5Rz — each card links to the product sheet for its target.
 */
export default function Pricing() {
  const { tx, lang } = useLang()
  const { vatMode, vatKey } = useRegion()

  return (
    <section id="tarifs" className="da-section scroll-mt-20">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('pricing.tag')}</span>
          <Rich as="h2" html={tx('pricing.h2')} className="da-h2" />
          <p className="da-intro">{tx('pricing.intro')}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <VatToggle className="mt-7" />
        </Reveal>

        <div className="mt-9 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PLANS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.06} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-da-lg bg-white p-6 transition-shadow duration-200 hover:shadow-da-md
                            ${p.best ? 'border-[1.5px] border-sage' : 'border border-line-soft'}`}
              >
                {p.best && (
                  <span className="absolute -top-[11px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-sage px-3 py-[3px] text-[10px] font-bold tracking-[.3px] text-white">
                    {tx('pricing.popular')}
                  </span>
                )}

                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[1.2px] text-graphite-light">
                  {tx(`pricing.p${p.n}.name`)}
                </div>
                <div className="font-ui text-[30px] font-bold leading-none text-graphite">
                  <sup className="align-super text-sm font-normal text-graphite-mid">€</sup>
                  {formatPrice(p, vatMode, lang)}
                  <span className="text-xs font-normal text-graphite-light">{tx('pricing.mo')}</span>
                </div>
                <div className="mt-1 text-[11px] font-semibold uppercase tracking-[.6px] text-sage">{tx(vatKey)}</div>

                <p className="my-2 mb-3.5 text-xs leading-[1.6] text-graphite-light">{tx(`pricing.p${p.n}.desc`)}</p>
                <div className="mb-3.5 h-px bg-line-soft" />

                <ul className="mb-4 flex flex-1 flex-col gap-[7px]">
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

                <Link
                  to={`/souscrire?plan=${p.n}`}
                  className={`${p.best ? 'da-btn-primary' : 'da-btn-outline'} mt-auto w-full !px-3 !py-2.5 text-center !text-[13px] leading-tight`}
                >
                  {tx('nav.subscribe')}
                </Link>
                <Link
                  to={`/offres/${targetOfPlan(p.n).slug}`}
                  className="mt-2 text-center text-[11px] font-medium text-graphite-light underline underline-offset-2 transition-colors hover:text-sage"
                >
                  {tx('pricing.sheet')}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-graphite-light">{tx('pricing.note')}</p>
      </div>
    </section>
  )
}
