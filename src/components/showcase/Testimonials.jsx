import Reveal from '../Reveal'
import { useLang } from '../../i18n/LanguageContext'

const PEOPLE = [
  { n: 1, initials: 'DL', name: 'Dr. Laurent' },
  { n: 2, initials: 'SM', name: 'Dr. Mercier' },
  { n: 3, initials: 'PB', name: 'Dr. Benali' },
]

export default function Testimonials() {
  const { tx } = useLang()
  return (
    <section id="temoignages" className="da-section bg-offw">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('testi.tag')}</span>
          <h2 className="da-h2">{tx('testi.h2')}</h2>
        </Reveal>

        <div className="mt-11 grid gap-4 md:grid-cols-3">
          {PEOPLE.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08} className="h-full">
              <figure className="h-full rounded-da-lg border border-line-soft bg-white p-6">
                <div className="mb-2.5 text-[15px] text-[#C8A840]" aria-label="5/5">★★★★★</div>
                <blockquote className="mb-4 text-sm italic leading-[1.72] text-graphite">{tx(`testi.t${p.n}.q`)}</blockquote>
                <figcaption className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-light text-[13px] font-semibold text-sage">
                    {p.initials}
                  </span>
                  <span>
                    <span className="block text-[13px] font-semibold text-graphite">{p.name}</span>
                    <span className="block text-xs text-graphite-light">{tx(`testi.t${p.n}.r`)}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
