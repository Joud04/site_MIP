import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

/** Mock practice dashboard — the .hero-card block from the artifacts. */
function DashboardCard() {
  const { tx } = useLang()
  const rows = [
    { ref: 'MIP-2841', name: 'Straumann BLT Ø4.1mm', meta: 'M. Bernard · 14/06/2026', state: 'ok' },
    { ref: 'MIP-2840', name: 'Nobel Active Ø3.5mm', meta: 'Mme Leclerc · 12/06/2026', state: 'ok' },
    { ref: 'MIP-2839', name: 'Zimmer TSV Ø4.7mm', meta: 'M. Petit · 10/06/2026', state: 'warn' },
    { ref: 'MIP-2838', name: 'Dentsply Astra Ø4.0mm', meta: 'Mme Rousseau · 08/06/2026', state: 'ok' },
  ]

  return (
    <div className="overflow-hidden rounded-[14px] border border-white/[.13] bg-white/[.06]">
      <div className="flex items-center gap-2 border-b border-white/[.08] bg-black/10 px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-1 text-[11px] text-white/40">MIP — Dr. Moreau</span>
      </div>
      <div className="p-4">
        {rows.map((r) => (
          <div key={r.ref} className="flex items-center gap-2.5 border-b border-white/[.06] py-2.5 last:border-0">
            <span className="shrink-0 rounded bg-sage-pale/20 px-[7px] py-0.5 font-mono text-[11px] font-semibold text-sage-pale">
              {r.ref}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-white/85">{r.name}</span>
              <span className="block text-[11px] text-white/35">{r.meta}</span>
            </span>
            {r.state === 'ok' ? (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-sage-pale/10 px-2 py-0.5 text-[11px] text-sage-pale">
                ✓ {tx('dash.traced')}
              </span>
            ) : (
              <span className="shrink-0 whitespace-nowrap rounded-full bg-[#E8C882]/10 px-2 py-0.5 text-[11px] text-[#E8C882]">
                ⚡ {tx('dash.lowstock')}
              </span>
            )}
          </div>
        ))}
        <p className="mt-3 rounded-lg bg-sage-pale/10 px-3 py-2.5 text-xs leading-[1.55] text-white/65">
          💡 {tx('dash.ai')}
        </p>
      </div>
    </div>
  )
}

export default function Hero() {
  const { tx } = useLang()
  const pills = [
    ['🇫🇷', tx('hero.pill1')],
    ['🔒', tx('hero.pill2')],
    ['🆓', tx('hero.pill3')],
    ['⚡', tx('hero.pill4')],
  ]

  return (
    <header className="da-hero-bg relative overflow-hidden px-7 py-16 text-white md:py-[90px]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 70% 50%, rgba(74,124,111,.18) 0%, transparent 70%)' }}
      />
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-16 h-[420px] w-[420px] rounded-full bg-white/[.025]" />

      <div className="relative z-[1] mx-auto grid max-w-da items-center gap-10 lg:grid-cols-[1fr_400px] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <span className="mb-6 inline-flex items-center gap-[7px] rounded-full border border-white/[.18] bg-white/10 px-3.5 py-[5px] text-xs text-white/75">
            ⚖️ {tx('hero.decree')}
          </span>

          <Rich
            as="h1"
            html={tx('hero.h1')}
            className="mb-[18px] font-ui text-[clamp(28px,4vw,46px)] font-semibold leading-[1.12] text-white [&_em]:not-italic [&_em]:text-sage-pale"
          />

          <p className="mb-8 max-w-[460px] text-base leading-[1.75] text-white/70">{tx('hero.sub')}</p>

          <div className="mb-9 flex flex-wrap gap-2.5">
            <Link to="/souscrire" className="da-btn-primary">{tx('hero.cta1')}</Link>
            <a href="#cta" className="da-btn-ghost">{tx('hero.cta2')}</a>
          </div>

          <div className="flex flex-wrap gap-2">
            {pills.map(([icon, label]) => (
              <span key={label} className="da-chip">
                <span aria-hidden>{icon}</span> {label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.2, 0.7, 0.2, 1] }}
          className="w-full max-w-[460px] justify-self-center lg:justify-self-end"
        >
          <DashboardCard />
        </motion.div>
      </div>
    </header>
  )
}
