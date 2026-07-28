import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './content'
import { showcase, LANGUAGES, DEFAULT_LANG } from './showcase'
import { detectLanguage } from '../lib/geo'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'mip-lang'
const CODES = LANGUAGES.map((l) => l.code)

/**
 * A returning visitor keeps whatever they last picked. A first-time visitor is
 * served the language matching their region — France in French, everyone else
 * in English (Trello [Site] FANIwhqa).
 */
function readStoredLang() {
  if (typeof window === 'undefined') return DEFAULT_LANG
  const stored = localStorage.getItem(STORAGE_KEY)
  if (CODES.includes(stored)) return stored
  const detected = detectLanguage()
  return CODES.includes(detected) ? detected : DEFAULT_LANG
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((next) => {
    if (CODES.includes(next)) setLangState(next)
  }, [])

  /** Flat-key lookup for the showcase dictionary, falling back to French. */
  const tx = useCallback(
    (key) => showcase[lang]?.[key] ?? showcase[DEFAULT_LANG][key] ?? key,
    [lang],
  )

  const value = useMemo(
    () => ({
      lang,
      setLang,
      languages: LANGUAGES,
      current: LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0],
      toggle: () => setLangState((l) => (l === 'fr' ? 'en' : 'fr')),
      tx,
      // Legacy nested dictionary (Équipe / Souscrire pages). Only fr + en
      // exist there, so any other locale falls back to French.
      t: content[lang] ?? content[DEFAULT_LANG],
    }),
    [lang, setLang, tx],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
