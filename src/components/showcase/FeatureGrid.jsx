import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

const ICONS = ['📲', '☁️', '🔗', '📦', '🛡️', '🤝', '🪪', '🦷']

/** The 6-tile feature grid shared by mip_da_v2.html and mip_multilang.html. */
export default function FeatureGrid({ withLink = true }) {
  const { tx } = useLang()
  return (
    <section id="fonctionnalites" className="da-section">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('feat.tag')}</span>
          <Rich as="h2" html={tx('feat.h2')} className="da-h2" />
        </Reveal>

        <div className="mt-11 grid gap-3.5 md:grid-cols-2">
          {ICONS.map((icon, i) => (
            <Reveal key={icon} delay={(i % 2) * 0.06} className="h-full">
              <article className="da-card flex h-full gap-3.5 p-[22px] hover:border-sage-mid hover:shadow-da-xs">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-sage-light text-xl" aria-hidden>
                  {icon}
                </span>
                <div>
                  <h4 className="mb-1 font-ui text-sm font-semibold text-graphite">{tx(`feat.f${i + 1}.h`)}</h4>
                  <p className="text-[13px] leading-[1.65] text-graphite-light">{tx(`feat.f${i + 1}.p`)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {withLink && (
          <Reveal delay={0.1}>
            <div className="mt-9 text-center">
              <Link to="/fonctionnalites" className="da-btn-outline">{tx('feat.all')} →</Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
