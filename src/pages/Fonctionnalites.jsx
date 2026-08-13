import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import FeatureVisual from '../components/showcase/FeatureVisuals'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { getFeatures } from '../data/features'

const BADGE_TONES = {
  legal: 'bg-steel-light text-[#2E4A6A]',
  time: 'bg-amber-bg text-amber-text',
  risk: 'bg-clay-bg text-clay-text',
}

const INTRO_ICONS = { scan: '🔳', file: '🗂️', cloud: '📍' }

function JumpNav({ items, active }) {
  return (
    <div className="sticky top-[68px] z-[100] border-b border-line-soft bg-white">
      <div className="mx-auto flex max-w-da gap-0 overflow-x-auto px-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((it) => (
          <a
            key={it.id}
            href={`#${it.id}`}
            className={`whitespace-nowrap border-b-2 px-[18px] py-3.5 text-[13px] font-medium transition-colors duration-200 ${
              active === it.id ? 'border-sage text-sage' : 'border-transparent text-graphite-light hover:text-graphite'
            }`}
          >
            {it.label}
          </a>
        ))}
      </div>
    </div>
  )
}

function ChainBand({ chain }) {
  return (
    <div className="relative overflow-hidden bg-graphite px-7 py-[52px]">
      <div className="da-container relative z-[1]">
        <p className="mb-7 text-center text-[11px] font-semibold uppercase tracking-[1.8px] text-sage-pale">{chain.label}</p>
        <div className="flex flex-wrap items-center justify-center gap-y-6">
          {chain.nodes.map((node, i) => (
            <div key={node} className="flex items-center">
              <div className="flex w-[110px] flex-col items-center gap-2.5 px-3">
                <span
                  className={`grid h-[60px] w-[60px] place-items-center rounded-xl text-2xl ${
                    i === 1
                      ? 'border-[1.5px] border-sage-pale/50 bg-sage-pale/20 shadow-[0_0_0_4px_rgba(168,204,190,.08)]'
                      : 'border border-sage-pale/25 bg-sage-pale/10'
                  }`}
                  aria-hidden
                >
                  {['📦', '🛡️', '🦷', '🔬', '🙂'][i]}
                </span>
                <span className={`text-center text-[11px] leading-[1.4] ${i === 1 ? 'font-bold text-sage-pale' : 'text-white/55'}`}>
                  {node}
                </span>
              </div>
              {i < chain.nodes.length - 1 && (
                <span className="hidden items-center gap-1.5 px-1 sm:flex" aria-hidden>
                  <span className="h-px w-6 bg-sage-pale/30" />
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6h8M7 3l3 3-3 3" stroke="#A8CCBE" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Fonctionnalites() {
  const { lang, tx } = useLang()
  const f = getFeatures(lang)
  const [active, setActive] = useState(f.jump[0].id)

  useEffect(() => {
    const ids = f.jump.map((j) => j.id)
    const onScroll = () => {
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 160) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [f.jump])

  return (
    <>
      {/* Trello [Page Fonctionnalités] « Bannière verte — retirer les 4 infos » :
          les chips affichées dans l'ovale sous le texte ont été retirées. */}
      <PageHeader crumb={tx('nav.features')} title={tx('fp.title')} sub={tx('fp.sub')} />

      <JumpNav items={f.jump} active={active} />

      {/* Intro cards + key figures */}
      <section className="bg-offw px-7 pb-14 pt-12">
        <div className="da-container">
          <div className="grid gap-5 md:grid-cols-3">
            {f.intro.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col items-center gap-3.5 rounded-da-lg border border-line-soft bg-white p-6 text-center">
                  <span className="grid h-[72px] w-[72px] place-items-center rounded-full bg-sage-light text-[32px]" aria-hidden>
                    {INTRO_ICONS[c.icon]}
                  </span>
                  <div>
                    <div className="mb-1 font-ui text-sm font-semibold text-graphite">{c.title}</div>
                    <div className="text-xs leading-[1.6] text-graphite-light">{c.text}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {f.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="h-full">
                <div className="rounded-da border border-line-soft bg-white p-5 text-center">
                  <div className="font-ui text-[32px] font-bold leading-none text-sage">
                    {s.value}
                    <span className="text-base">{s.unit}</span>
                  </div>
                  <div className="mt-1.5 text-xs leading-[1.5] text-graphite-light">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Feature blocks */}
      {f.blocks.map((b) => (
        <section
          key={b.id}
          id={b.id}
          className={`scroll-mt-[120px] border-b border-line-soft py-16 md:py-20 ${b.alt ? 'bg-offw' : ''}`}
        >
          <div className="da-container">
            {/* When a block has no visual (Trello « retirer l'image/photo »), the
                text spans the full width instead of a 2-column split. */}
            <div className={`grid items-center gap-10 ${b.visual ? 'lg:grid-cols-2 lg:gap-16' : ''}`}>
              <Reveal className={b.visual && b.reverse ? 'lg:order-2' : ''}>
                {b.num && <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[2px] text-sage-mid">{b.num}</div>}
                <h2 className="mb-3 whitespace-pre-line font-ui text-[clamp(20px,2.5vw,28px)] font-semibold leading-[1.2] text-graphite">
                  {b.title}
                </h2>
                <p className="mb-6 text-[15px] leading-[1.78] text-graphite-light">{b.desc}</p>

                {b.badge && (
                  <div className={`mb-5 inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold ${BADGE_TONES[b.badge.tone]}`}>
                    {b.badge.text}
                  </div>
                )}

                <ul className="mb-7 flex flex-col gap-2.5">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-graphite">
                      <span className="mt-px shrink-0 font-bold text-sage" aria-hidden>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>

                {b.callout && (
                  <div className="mb-6 rounded-r-da border-l-[3px] border-sage bg-sage-light px-4 py-3 text-[13px] leading-[1.6] text-graphite-mid">
                    <strong className="text-sage-dark">{b.callout.strong}</strong>
                    {b.callout.text}
                  </div>
                )}

                {!b.noSubscribe && (
                  <Link to="/souscrire" className="da-btn-primary">{f.subscribe} →</Link>
                )}
              </Reveal>

              {b.visual && (
                <Reveal delay={0.08} className={b.reverse ? 'lg:order-1' : ''}>
                  <FeatureVisual name={b.visual} />
                </Reveal>
              )}
            </div>
          </div>
        </section>
      ))}

      <ChainBand chain={f.chain} />

      {/* Final CTA strip */}
      <section className="bg-gradient-to-br from-[#2C3B3A] to-[#3D5248] px-7 py-16 text-center text-white">
        <div className="mx-auto max-w-[560px]">
          <span className="da-tag !text-sage-pale">{f.cta.tag}</span>
          <h2 className="mb-3 whitespace-pre-line font-ui text-[clamp(24px,3vw,36px)] font-semibold leading-[1.18] text-white">
            {f.cta.title}
          </h2>
          <p className="mb-9 text-base leading-[1.75] text-white/65">{f.cta.text}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <Link to="/souscrire" className="da-btn-primary">{f.cta.primary} →</Link>
            <Link to="/contact" className="da-btn-ghost">{f.cta.secondary}</Link>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-white/45">
            {f.cta.trust.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
