import { Routes, Route, useLocation, Navigate, Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import SiteNav from './components/showcase/SiteNav'
import SiteFooter from './components/showcase/SiteFooter'
import ScrollToTop from './components/ScrollToTop'
import Landing from './pages/Landing'
import Fonctionnalites from './pages/Fonctionnalites'
import Faq from './pages/Faq'
import Equipe from './pages/Equipe'
import Souscrire from './pages/Souscrire'
import Contact from './pages/Contact'
import Evenements from './pages/Evenements'
import Offres from './pages/Offres'
import Offre from './pages/Offre'
import Legal from './pages/Legal'
import { useLang } from './i18n/LanguageContext'

function Page({ children }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      {children}
    </motion.main>
  )
}

function NotFound() {
  const { tx } = useLang()
  return (
    <div className="da-container flex min-h-[60vh] flex-col items-center justify-center gap-6 py-24 text-center">
      <span className="font-ui text-7xl font-bold text-sage-mid">404</span>
      <h1 className="da-h2">Page introuvable</h1>
      <Link to="/" className="da-btn-primary">{tx('nav.solution')}</Link>
    </div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="flex min-h-screen flex-col bg-warm font-ui text-graphite">
      <ScrollToTop />
      <SiteNav />
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><Landing /></Page>} />
            <Route path="/fonctionnalites" element={<Page><Fonctionnalites /></Page>} />
            <Route path="/faq" element={<Page><Faq /></Page>} />
            <Route path="/souscrire" element={<Page><Souscrire /></Page>} />

            {/* Trello [Site] JrYxyeH1 — Événements + Contact au menu */}
            <Route path="/evenements" element={<Page><Evenements /></Page>} />
            <Route path="/contact" element={<Page><Contact /></Page>} />

            {/* Trello [Site] VMyYd5Rz — fiches produit par cible */}
            <Route path="/offres" element={<Page><Offres /></Page>} />
            <Route path="/offres/:slug" element={<Page><Offre /></Page>} />

            {/* Trello [Site] dDTMyJRS — CGV sans la partie 4 « prélèvement SEPA » */}
            <Route path="/cgv" element={<Page><Legal id="cgv" /></Page>} />
            <Route path="/mentions-legales" element={<Page><Legal id="mentions-legales" /></Page>} />
            <Route path="/confidentialite" element={<Page><Legal id="confidentialite" /></Page>} />

            {/*
              « L'équipe » is no longer linked from the nav or the footer
              (Trello [Site] JrYxyeH1) but the route is kept so existing
              bookmarks and inbound links keep resolving instead of 404-ing.
            */}
            <Route path="/equipe" element={<Page><Equipe /></Page>} />

            {/* Legacy / convenience aliases — pricing lives on the landing page */}
            <Route path="/tarifs" element={<Navigate to="/#tarifs" replace />} />
            <Route path="/nous-contacter" element={<Navigate to="/contact" replace />} />
            <Route path="/evenement" element={<Navigate to="/evenements" replace />} />
            <Route path="*" element={<Page><NotFound /></Page>} />
          </Routes>
        </AnimatePresence>
      </div>
      <SiteFooter />
    </div>
  )
}
