import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

const AUDIENCES = [
  { key: 'ch', icon: '🦷', accent: 'from-sage to-sage-mid', cta: '/souscrire', primary: true },
  { key: 'lb', icon: '🔬', accent: 'from-sage-mid to-sage-pale', cta: '#cta', primary: false },
]

export default function ForWho() {
  const { tx } = useLang()
  return (
    <section id="pourqui" className="da-section bg-offw">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('fw.tag')}</span>
          <Rich as="h2" html={tx('fw.h2')} className="da-h2" />
          <p className="da-intro">{tx('fw.intro')}</p>
        </Reveal>

        <div className="mt-11 grid gap-5 md:grid-cols-2">
          {AUDIENCES.map((a, i) => (
            <Reveal key={a.key} delay={i * 0.1} className="h-full">
              <article className="relative h-full overflow-hidden rounded-da-lg border border-line-soft bg-white p-7 transition-shadow duration-200 hover:shadow-da-sm">
                <span className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${a.accent}`} aria-hidden />
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-[11px] bg-sage-light text-[22px]" aria-hidden>
                  {a.icon}
                </div>
                <h3 className="mb-2.5 font-ui text-[17px] font-semibold text-graphite">{tx(`fw.${a.key}.h`)}</h3>
                <p className="mb-[18px] text-[13px] leading-[1.7] text-graphite-light">{tx(`fw.${a.key}.p`)}</p>

                <ul className="mb-[22px] flex flex-col gap-[7px]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <li key={n} className="flex items-start gap-2 text-[13px] text-graphite">
                      <span className="mt-px shrink-0 font-bold text-sage" aria-hidden>✓</span>
                      {tx(`fw.${a.key}.l${n}`)}
                    </li>
                  ))}
                </ul>

                {a.primary ? (
                  <Link to={a.cta} className="da-btn-primary">{tx(`fw.${a.key}.cta`)}</Link>
                ) : (
                  <a href={a.cta} className="da-btn-outline">{tx(`fw.${a.key}.cta`)}</a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
