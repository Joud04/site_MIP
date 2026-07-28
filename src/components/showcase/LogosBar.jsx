import { useLang } from '../../i18n/LanguageContext'

const PMS = ['WeClever', 'Logos', 'Veasy', 'Julie Solutions']

export default function LogosBar() {
  const { tx } = useLang()
  return (
    <div className="border-b border-line-soft bg-white px-7 py-[18px]">
      <div className="mx-auto flex max-w-da flex-wrap items-center justify-center gap-x-6 gap-y-3">
        <span className="text-[11px] font-semibold uppercase tracking-[1.2px] text-graphite-light">
          {tx('logos.label')}
        </span>
        {PMS.map((n) => (
          <span key={n} className="rounded-[7px] border border-line bg-offw px-3.5 py-1.5 text-xs font-medium text-graphite-mid">
            {n}
          </span>
        ))}
        <span className="rounded-[7px] border border-line bg-offw px-3.5 py-1.5 text-xs font-medium text-graphite-mid">
          {tx('logos.api')}
        </span>
      </div>
    </div>
  )
}
