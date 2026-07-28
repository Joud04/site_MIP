import { Link } from 'react-router-dom'
import BrandMark from './BrandMark'
import { useLang } from '../../i18n/LanguageContext'

const EMAIL = 'info@myimplantpassport.com'

export default function SiteFooter() {
  const { tx } = useLang()

  const solution = [
    { to: '/#pourqui', label: tx('nav.forwho') },
    { to: '/fonctionnalites', label: tx('nav.features') },
    { to: '/offres', label: tx('offers.tag') },
    { to: '/#tarifs', label: tx('nav.pricing') },
    { to: '/faq', label: tx('nav.faq') },
  ]

  /** Trello [Site] JrYxyeH1 — « L'équipe » removed, Événements + Contact added. */
  const company = [
    { to: '/evenements', label: tx('footer.events') },
    { to: '/contact', label: tx('footer.contact') },
    { to: '/souscrire', label: tx('footer.demo') },
  ]

  /** Trello [Site] dDTMyJRS — the CGV must be reachable from every page. */
  const info = [
    { to: '/cgv', label: tx('footer.cgv') },
    { to: '/mentions-legales', label: tx('footer.legal') },
    { to: '/confidentialite', label: tx('footer.privacy') },
  ]

  const linkClass = 'mb-2 block text-[13px] text-white/45 transition-colors hover:text-white/80'

  return (
    <footer className="bg-graphite px-7 pb-7 pt-12">
      <div className="mx-auto max-w-da">
        <div className="mb-9 grid gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <BrandMark light />
            <p className="mt-3 max-w-[240px] text-[13px] leading-[1.7] text-white/40">{tx('footer.desc')}</p>
          </div>

          <div>
            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-white/30">{tx('footer.col1')}</h4>
            {solution.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </div>

          <div>
            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-white/30">{tx('footer.col2')}</h4>
            {company.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </Link>
            ))}
            <a href={`mailto:${EMAIL}`} className={linkClass}>
              {EMAIL}
            </a>
            <a href="http://www.myimplantpassport.fr" className={linkClass}>
              {tx('nav.login')}
            </a>
          </div>

          <div>
            <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-white/30">{tx('footer.col3')}</h4>
            {info.map((l) => (
              <Link key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-white/[.08] pt-5 text-xs text-white/30">
          <span>{tx('footer.rights')}</span>
          <div className="flex gap-2">
            <a
              href="https://www.instagram.com/myimplantpassport/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-[30px] w-[30px] place-items-center rounded-[7px] border border-white/10 bg-white/[.06] transition-colors hover:bg-white/[.14]"
            >
              <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] text-white/50" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/company/my-implant-passport/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-[30px] w-[30px] place-items-center rounded-[7px] border border-white/10 bg-white/[.06] transition-colors hover:bg-white/[.14]"
            >
              <svg viewBox="0 0 24 24" className="h-[15px] w-[15px] text-white/50" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5a2.5 2.5 0 11.02 5 2.5 2.5 0 01-.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.02-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21H9z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
