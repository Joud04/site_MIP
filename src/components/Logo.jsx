import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'

// Brand mark: a passport/shield glyph with a stylised implant + wordmark.
export default function Logo({ onClick, light = false }) {
  const { t } = useLang()
  return (
    <Link to="/" onClick={onClick} className="group inline-flex items-center gap-3">
      <span className="relative grid h-11 w-11 place-items-center rounded-2xl bg-brand-500 text-cream shadow-lift transition-transform duration-300 group-hover:-rotate-6">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M12 8.5v6" />
          <path d="M9.5 9.5l2.5-1 2.5 1" />
          <path d="M9.8 13.5h4.4" />
        </svg>
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-cream bg-brand-300" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-lg font-extrabold tracking-tight ${light ? 'text-cream' : 'text-ink'}`}>
          My Implant <span className="text-brand-500">Passport</span>
        </span>
        <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.25em] ${light ? 'text-brand-100/80' : 'text-ink-muted'}`}>
          {t.meta.tagline}
        </span>
      </span>
    </Link>
  )
}
