import { motion } from 'framer-motion'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import DemoForm from '../components/DemoForm'
import { IconScan, IconShield, IconCheckSimple } from '../components/Icons'
import { featureIcons, pillarIcons, benefitIcons } from '../components/iconGroups'
import { useLang } from '../i18n/LanguageContext'

/* ---------- Hero passport mock (designed from scratch, not scraped) ---------- */
function PassportCard({ h }) {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative z-10 w-full max-w-sm rounded-[1.75rem] border border-brand-100 bg-white/90 p-6 shadow-glow backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-500">{h.cardTitle}</span>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-cream"><IconScan className="h-5 w-5" /></span>
        </div>
        <div className="mt-5 h-px w-full bg-gradient-to-r from-brand-200 to-transparent" />
        <div className="mt-5 space-y-4">
          {[['#', 'IMP-2025-0481'], ['Marque', 'Straumann® BLX'], ['Lot', 'A24-7731'], ['Ø / L', '4.0 × 10 mm']].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wide text-ink-muted">{k}</span>
              <span className="font-display text-sm font-bold text-ink">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-cream"><IconCheckSimple className="h-4 w-4" /></span>
          <span className="text-xs font-semibold text-brand-700">{h.cardField} enregistré · {h.badge}</span>
        </div>
      </motion.div>

      {/* floating chips */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute -right-3 top-6 z-20 animate-float rounded-2xl border border-brand-100 bg-white px-4 py-3 shadow-lift"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-600"><IconShield className="h-5 w-5" /></span>
          <div className="leading-tight">
            <p className="text-[11px] font-bold text-ink">HDS · RGPD</p>
            <p className="text-[10px] text-ink-muted">Hébergé en France</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function Hero() {
  const { t } = useLang()
  const h = t.home.hero
  const stagger = { animate: { transition: { staggerChildren: 0.12 } } }
  const item = {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] } },
  }

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-mesh-brand" />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05]" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" />

      <div className="container-edge relative grid items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
        <motion.div variants={stagger} initial="initial" animate="animate">
          <motion.span variants={item} className="eyebrow">{h.eyebrow}</motion.span>
          <motion.h1 variants={item} className="mt-6 text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            {h.title[0]}{' '}
            <span className="relative whitespace-nowrap text-brand-500">
              {h.title[1]}
              <svg className="absolute -bottom-2 left-0 h-3 w-full text-brand-300" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>
                <path d="M2 8 C 50 2, 150 2, 198 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            <span className="text-ink">{h.title[2]}</span>
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{h.lead}</motion.p>
          <motion.p variants={item} className="mt-3 max-w-xl text-base text-ink-muted">{h.sub}</motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href="#demo" withArrow>{h.ctaPrimary}</Button>
            <Button href="#decouvrir" variant="ghost">{h.ctaSecondary}</Button>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-brand-100 pt-8">
            {h.stats.map((s) => (
              <div key={s.label}>
                <dt className="font-display text-2xl font-extrabold text-brand-600 sm:text-3xl">{s.value}</dt>
                <dd className="mt-1 text-xs leading-snug text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <div className="flex justify-center lg:justify-end">
          <PassportCard h={h} />
        </div>
      </div>
    </section>
  )
}

function Intro() {
  const { t } = useLang()
  const i = t.home.intro
  return (
    <section id="decouvrir" className="container-edge scroll-mt-24 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <SectionHeading eyebrow={i.eyebrow} title={i.title} />
        <div className="space-y-6">
          <Reveal delay={0.1}><p className="text-lg leading-relaxed text-ink-soft">{i.body}</p></Reveal>
          <Reveal delay={0.18}>
            <div className="rounded-2xl border-l-4 border-brand-400 bg-brand-50/70 px-5 py-4 text-sm font-medium text-brand-800">
              {i.legal}
            </div>
          </Reveal>
          <ul className="space-y-3">
            {i.highlights.map((hl, idx) => (
              <Reveal as="li" key={idx} delay={0.24 + idx * 0.08} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-500 text-cream"><IconCheckSimple className="h-4 w-4" /></span>
                <span className="text-base text-ink-soft">{hl}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const { t } = useLang()
  const f = t.home.features
  return (
    <section className="container-edge py-20 lg:py-24">
      <SectionHeading eyebrow={f.eyebrow} title={f.title} center />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {f.items.map((it, idx) => {
          const Icon = featureIcons[idx]
          return (
            <Reveal key={idx} delay={idx * 0.08} className="group h-full">
              <div className="card-surface flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-cream shadow-lift transition-transform duration-300 group-hover:-rotate-6">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-6 text-lg font-bold leading-snug">{it.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{it.body}</p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function Pillars() {
  const { t } = useLang()
  const p = t.home.pillars
  return (
    <section className="relative overflow-hidden py-20 lg:py-28">
      <div className="container-edge">
        <div className="overflow-hidden rounded-[2.5rem] border border-brand-800/40 bg-brand-950 p-8 sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute" />
          <div className="relative">
            <div className="max-w-2xl">
              <span className="eyebrow border-brand-700/60 bg-brand-900/40 text-brand-200">{p.eyebrow}</span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">{p.title}</h2>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {p.items.map((it, idx) => {
                const Icon = pillarIcons[idx]
                return (
                  <Reveal key={idx} delay={idx * 0.08}>
                    <div className="group flex gap-5 rounded-3xl border border-brand-800/60 bg-brand-900/40 p-6 transition-colors duration-300 hover:border-brand-400/70">
                      <div className="flex flex-col items-center gap-3">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-400 text-brand-950"><Icon className="h-6 w-6" /></span>
                        <span className="font-display text-xs font-bold text-brand-400">{it.n}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-cream">{it.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-brand-200/80">{it.body}</p>
                      </div>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Benefits() {
  const { t } = useLang()
  const b = t.home.benefits
  return (
    <section className="container-edge py-12 lg:py-16">
      <Reveal><h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">{b.title}</h2></Reveal>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {b.items.map((label, idx) => {
          const Icon = benefitIcons[idx]
          return (
            <Reveal key={idx} delay={idx * 0.06}>
              <div className="flex h-full flex-col items-center gap-3 rounded-3xl border border-brand-100 bg-white/70 px-4 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-soft">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon className="h-6 w-6" /></span>
                <span className="text-xs font-semibold leading-tight text-ink-soft">{label}</span>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

function MissionVision() {
  const { t } = useLang()
  const m = t.home.missionVision
  return (
    <section className="container-edge py-20 lg:py-24">
      <div className="mb-10"><span className="eyebrow">{m.eyebrow}</span></div>
      <div className="grid gap-6 lg:grid-cols-2">
        {[m.mission, m.vision].map((blk, idx) => (
          <Reveal key={idx} delay={idx * 0.1}>
            <div className="relative h-full overflow-hidden rounded-4xl border border-brand-100 bg-gradient-to-br from-white to-brand-50/60 p-8 lg:p-10">
              <span className="font-display text-6xl font-extrabold text-brand-100">{String(idx + 1).padStart(2, '0')}</span>
              <h3 className="mt-2 text-2xl font-extrabold text-brand-700">{blk.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-ink-soft">{blk.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CtaBand() {
  const { t } = useLang()
  const c = t.home.cta
  return (
    <section className="container-edge py-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-500 px-8 py-14 text-center text-cream sm:px-16 sm:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.06]" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-300/40 blur-2xl" />
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-brand-100">{c.eyebrow}</span>
          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-cream sm:text-4xl">{c.title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-brand-50/90">{c.body}</p>
          <div className="mt-9">
            <a href="#demo" className="btn group bg-cream text-brand-700 shadow-lift hover:-translate-y-0.5 hover:bg-white">
              {c.button}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

function DemoSection() {
  const { t } = useLang()
  const f = t.home.form
  return (
    <section id="demo" className="container-edge scroll-mt-24 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <SectionHeading eyebrow={f.eyebrow} title={f.title} />
        <Reveal delay={0.12}>
          <div className="card-surface p-7 sm:p-9">
            <DemoForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Features />
      <Pillars />
      <Benefits />
      <MissionVision />
      <CtaBand />
      <DemoSection />
    </>
  )
}
