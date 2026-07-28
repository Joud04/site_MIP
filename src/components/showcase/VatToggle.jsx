import { useLang } from '../../i18n/LanguageContext'
import { useRegion } from '../../context/RegionContext'

/**
 * HT / TTC switch — Trello [Site] eyNWXuDv + 6HMOCBjN.
 *
 * The initial position comes from the region detected at first load
 * (France → TTC, rest of Europe and outside Europe → HT); the visitor can
 * override it and the choice is persisted.
 */
export default function VatToggle({ className = '' }) {
  const { tx } = useLang()
  const { vatMode, setVatMode } = useRegion()

  const opt = (mode, label) => (
    <button
      key={mode}
      type="button"
      onClick={() => setVatMode(mode)}
      aria-pressed={vatMode === mode}
      className={`rounded-[7px] px-3.5 py-1.5 text-[13px] font-semibold transition-colors duration-150 ${
        vatMode === mode ? 'bg-white text-sage shadow-da-xs' : 'text-graphite-light hover:text-graphite'
      }`}
    >
      {label}
    </button>
  )

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`}>
      <div
        role="group"
        aria-label={tx('pricing.vat.legend')}
        className="inline-flex items-center gap-1 rounded-[10px] border border-line-soft bg-offw p-1"
      >
        {opt('ht', tx('pricing.vat.ht'))}
        {opt('ttc', tx('pricing.vat.ttc'))}
      </div>
      <p className="max-w-[520px] text-center text-xs leading-[1.6] text-graphite-light">
        {vatMode === 'ttc' ? tx('pricing.vat.note.ttc') : tx('pricing.vat.note.ht')}
      </p>
    </div>
  )
}
