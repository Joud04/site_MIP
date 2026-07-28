import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { useLang } from '../i18n/LanguageContext'

const initials = (name) =>
  name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()

// Deterministic accent rotation so cards feel varied but cohesive.
const tints = [
  'from-brand-400 to-brand-600',
  'from-brand-300 to-brand-500',
  'from-brand-500 to-brand-700',
]

export default function Equipe() {
  const { t } = useLang()
  const team = t.team
  return (
    <>
      <PageHero eyebrow={team.eyebrow} title={team.title} lead={team.lead} />

      <section className="container-edge pb-24 pt-4 lg:pb-32">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((m, idx) => (
            <Reveal key={m.name} delay={(idx % 3) * 0.08}>
              <article className="group relative h-full overflow-hidden rounded-4xl border border-brand-100 bg-white/80 p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-lift">
                <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex items-center gap-5">
                  <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${tints[idx % tints.length]} font-display text-xl font-extrabold text-cream shadow-lift`}>
                    {initials(m.name)}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-ink">{m.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-brand-600">{m.role}</p>
                  </div>
                </div>
                <div className="relative mt-6 h-px w-full bg-gradient-to-r from-brand-200 to-transparent" />
                <div className="relative mt-4 flex gap-3 text-ink-muted">
                  <a href="#" aria-label="LinkedIn" className="transition-colors hover:text-brand-600">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" strokeLinecap="round"/></svg>
                  </a>
                  <a href="#" aria-label="E-mail" className="transition-colors hover:text-brand-600">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 flex flex-col items-center gap-4 rounded-4xl border border-brand-100 bg-brand-50/50 px-8 py-12 text-center">
            <h3 className="text-2xl font-extrabold text-ink">{t.home.cta.title}</h3>
            <p className="max-w-xl text-ink-soft">{t.home.cta.body}</p>
            <Button to="/souscrire" withArrow className="mt-2">{t.nav.cta}</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
