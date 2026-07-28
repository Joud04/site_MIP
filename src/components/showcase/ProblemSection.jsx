import Reveal from '../Reveal'
import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

const CARDS = [
  { key: 'c1', icon: '📋' },
  { key: 'c2', icon: '⏱️' },
  { key: 'c3', icon: '⚠️' },
  { key: 'c4', icon: '📦' },
]

export default function ProblemSection() {
  const { tx } = useLang()
  return (
    <section id="probleme" className="da-section">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('prob.tag')}</span>
          <Rich as="h2" html={tx('prob.h2')} className="da-h2" />
          <Rich as="p" html={tx('prob.intro')} className="da-intro [&_strong]:font-semibold [&_strong]:text-graphite" />
        </Reveal>

        <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.key} delay={i * 0.07} className="h-full">
              <article className="da-card h-full p-[22px] hover:border-sage-mid hover:shadow-da-sm">
                <div className="mb-3 text-[26px]" aria-hidden>{c.icon}</div>
                <h3 className="mb-1.5 font-ui text-sm font-semibold text-graphite">{tx(`prob.${c.key}.h`)}</h3>
                <p className="text-[13px] leading-[1.65] text-graphite-light">{tx(`prob.${c.key}.p`)}</p>
                <span className="mt-2.5 inline-block rounded bg-clay-bg px-2 py-0.5 text-xs font-semibold text-clay-text">
                  {tx(`prob.${c.key}.stat`)}
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
