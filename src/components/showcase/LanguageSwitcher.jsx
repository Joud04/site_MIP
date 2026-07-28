import { useEffect, useRef, useState } from 'react'
import { useLang } from '../../i18n/LanguageContext'

/**
 * Language switcher ported from `mip_multilang.html` (.lang-sw / .lang-dropdown).
 * Flag trigger + dropdown, closes on outside click or Escape.
 */
export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang, languages, current } = useLang()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Langue / Language"
        className="flex items-center gap-[7px] rounded-lg border-[1.5px] border-line bg-white px-3 py-[7px]
                   text-[13px] font-medium text-graphite transition-colors duration-200
                   hover:border-graphite-mid hover:bg-offw"
      >
        <span className="text-base leading-none">{current.flag}</span>
        {!compact && <span>{current.name}</span>}
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
          className={`shrink-0 text-graphite-light transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div
        role="listbox"
        className={`absolute right-0 top-[calc(100%+6px)] z-[300] min-w-[168px] overflow-hidden rounded-[10px]
                    border-[1.5px] border-line bg-white shadow-da-md transition-all duration-200
                    ${open ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1.5 opacity-0'}`}
      >
        {languages.map((l) => (
          <button
            key={l.code}
            type="button"
            role="option"
            aria-selected={l.code === lang}
            onClick={() => choose(l.code)}
            className={`flex w-full items-center gap-2.5 px-3.5 py-2.5 text-left transition-colors duration-150
                        ${l.code === lang ? 'bg-sage-light' : 'hover:bg-offw'}`}
          >
            <span className="shrink-0 text-lg leading-none">{l.flag}</span>
            <span className="flex-1">
              <span className="block text-[13px] font-medium text-graphite">{l.name}</span>
              <span className="block text-[11px] text-graphite-light">{l.native}</span>
            </span>
            {l.code === lang && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />}
          </button>
        ))}
      </div>
    </div>
  )
}
