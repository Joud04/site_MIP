import Reveal from '../Reveal'
import { useLang } from '../../i18n/LanguageContext'

const PILLS = [
  ['⚖️', 'legal.p1'],
  ['🇪🇺', 'legal.p2'],
  ['🔒', 'legal.p3'],
  ['🇫🇷', 'legal.p4'],
]

export default function LegalBand() {
  const { tx } = useLang()
  return (
    <div className="bg-graphite px-7 py-14 text-white">
      <Reveal className="mx-auto max-w-da text-center">
        <span className="da-tag !text-sage-pale">{tx('legal.tag')}</span>
        <h2 className="da-h2 !text-white">{tx('legal.h2')}</h2>
        <p className="mx-auto mb-7 mt-2.5 max-w-[520px] text-[15px] leading-[1.75] text-white/60">{tx('legal.p')}</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {PILLS.map(([icon, key]) => (
            <span
              key={key}
              className="flex items-center gap-[7px] rounded-[7px] border border-white/[.14] bg-white/[.08] px-4 py-2.5 text-xs text-white/75"
            >
              <span aria-hidden>{icon}</span> {tx(key)}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
