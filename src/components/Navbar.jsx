import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import Button from './Button'
import { IconMenu, IconClose } from './Icons'
import { useLang } from '../i18n/LanguageContext'

function LangToggle({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <div className={`inline-flex items-center rounded-full border border-brand-200 bg-white/70 p-0.5 text-xs font-bold ${className}`}>
      {['fr', 'en'].map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors duration-200 ${
            lang === l ? 'bg-brand-500 text-cream shadow-sm' : 'text-ink-muted hover:text-brand-600'
          }`}
          aria-pressed={lang === l}
        >
          {l}
        </button>
      ))}
    </div>
  )
}

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/equipe', label: t.nav.team },
    { to: '/souscrire', label: t.nav.subscribe },
    { to: '/faq', label: t.nav.faq },
  ]

  const linkClass = ({ isActive }) =>
    `relative text-sm font-semibold transition-colors duration-200 link-underline ${
      isActive ? 'text-brand-600' : 'text-ink-soft hover:text-brand-600'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-brand-100/80 bg-cream/85 backdrop-blur-xl shadow-soft' : 'bg-transparent'
      }`}
    >
      <nav className="container-edge flex h-20 items-center justify-between gap-4">
        <Logo />

        <div className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <a href="#login" className="text-sm font-semibold text-ink-soft hover:text-brand-600 link-underline">
            {t.nav.login}
          </a>
          <Button to="/souscrire" withArrow>{t.nav.cta}</Button>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-xl border border-brand-200 bg-white/70 text-ink lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <IconClose className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-b border-brand-100 bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-edge flex flex-col gap-1 py-5">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-soft hover:bg-brand-50/60'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-3 flex items-center justify-between gap-3 px-1">
                <LangToggle />
                <Button to="/souscrire" onClick={closeMenu} withArrow className="flex-1 justify-center">{t.nav.cta}</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
