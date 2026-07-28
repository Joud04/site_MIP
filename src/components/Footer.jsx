import { Link } from 'react-router-dom'
import Logo from './Logo'
import { IconMail, IconShield } from './Icons'
import { useLang } from '../i18n/LanguageContext'
import { EMAIL } from '../i18n/content'

function Social({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-brand-700/60 text-brand-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-300 hover:text-brand-950"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const { t } = useLang()
  const year = 2025

  const nav = [
    { to: '/', label: t.nav.home },
    { to: '/equipe', label: t.nav.team },
    { to: '/souscrire', label: t.nav.subscribe },
    { to: '/faq', label: t.nav.faq },
  ]

  return (
    <footer className="relative mt-24 overflow-hidden bg-brand-950 text-brand-100">
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.04]" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-brand-500/20 blur-3xl" />

      <div className="container-edge relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <div className="[&_span]:text-cream">
            <Logo light />
          </div>
          <p className="mt-5 text-sm leading-relaxed text-brand-200/80">{t.footer.blurb}</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-brand-700/70 bg-brand-900/50 px-3.5 py-1.5 text-xs font-semibold text-brand-200">
            <IconShield className="h-4 w-4 text-brand-300" />
            {t.footer.compliance}
          </div>
        </div>

        <div>
          <h4 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">{t.footer.navTitle}</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {nav.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-brand-200/80 transition-colors hover:text-cream link-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">{t.footer.legalTitle}</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {t.footer.legal.map((l) => (
              <li key={l}>
                <a href="#" className="text-brand-200/80 transition-colors hover:text-cream link-underline">{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-cream text-sm font-bold uppercase tracking-[0.18em]">{t.footer.contactTitle}</h4>
          <a
            href={`mailto:${EMAIL.toLowerCase()}`}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-100 transition-colors hover:text-cream"
          >
            <IconMail className="h-5 w-5 text-brand-300" />
            {EMAIL.toLowerCase()}
          </a>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">{t.footer.follow}</p>
          <div className="mt-3 flex gap-3">
            <Social label="Instagram">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </Social>
            <Social label="LinkedIn">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 17v-7" strokeLinecap="round"/></svg>
            </Social>
          </div>
        </div>
      </div>

      <div className="container-edge relative flex flex-col items-center justify-between gap-3 border-t border-brand-800/60 py-6 text-xs text-brand-300 sm:flex-row">
        <p>© {year} My Implant Passport. {t.footer.rights}</p>
        <p className="text-brand-400">Décret N°2015-1171 · Règlement (UE) 2017/745</p>
      </div>
    </footer>
  )
}
