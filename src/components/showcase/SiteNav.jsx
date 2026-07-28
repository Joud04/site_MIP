import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import BrandMark from './BrandMark'
import LanguageSwitcher from './LanguageSwitcher'
import { useLang } from '../../i18n/LanguageContext'

const LOGIN_URL = 'http://www.myimplantpassport.fr'

export default function SiteNav() {
  const { tx } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /**
   * Trello [Site] JrYxyeH1 : « Menu : supprimer L'équipe (encore en ligne),
   * affichage Événements + Contact ». The /equipe route still resolves for old
   * bookmarks and inbound links, it is simply no longer advertised anywhere.
   */
  const links = [
    { to: '/', label: tx('nav.solution'), end: true },
    { to: '/fonctionnalites', label: tx('nav.features') },
    { to: '/#tarifs', label: tx('nav.pricing') },
    { to: '/faq', label: tx('nav.faq') },
    { to: '/evenements', label: tx('nav.events') },
    { to: '/contact', label: tx('nav.contact') },
  ]

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive ? 'font-semibold text-sage' : 'text-graphite-light hover:text-graphite'
    }`

  return (
    <header
      className={`sticky top-0 z-[200] border-b border-line bg-white/95 backdrop-blur-xl transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_2px_20px_rgba(44,45,46,.12)]' : 'shadow-[0_2px_16px_rgba(44,45,46,.08)]'
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-da items-center justify-between gap-4 px-7">
        <BrandMark />

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map((l) =>
            l.to.includes('#') ? (
              <Link key={l.to} to={l.to} className="text-sm font-medium text-graphite-light transition-colors duration-150 hover:text-graphite">
                {l.label}
              </Link>
            ) : (
              <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                {l.label}
              </NavLink>
            ),
          )}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <LanguageSwitcher />
          <a
            href={LOGIN_URL}
            className="rounded-lg border-[1.5px] border-line px-4 py-2 text-[13px] font-medium text-graphite-mid
                       transition-colors duration-200 hover:border-graphite-mid hover:bg-offw hover:text-graphite"
          >
            {tx('nav.login')}
          </a>
          <Link
            to="/souscrire"
            className="rounded-lg bg-sage px-5 py-[9px] text-[13px] font-semibold text-white transition-all duration-200
                       hover:bg-sage-dark hover:shadow-[0_3px_12px_rgba(74,124,111,.28)]"
          >
            {tx('nav.subscribe')}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={tx('nav.menu')}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg border-[1.5px] border-line text-graphite"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-line-soft bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-da flex-col gap-1 px-7 py-5">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={close}
                  className="rounded-da px-3 py-3 text-[15px] font-medium text-graphite-mid transition-colors hover:bg-offw hover:text-graphite"
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <a href={LOGIN_URL} className="da-btn-outline w-full">{tx('nav.login')}</a>
                <Link to="/souscrire" onClick={close} className="da-btn-primary w-full">{tx('nav.subscribe')}</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
