import Reveal from '../Reveal'
import { useLang } from '../../i18n/LanguageContext'

export default function HowItWorks() {
  const { tx } = useLang()
  return (
    <section id="comment" className="da-section bg-white">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('how.tag')}</span>
          <h2 className="da-h2">{tx('how.h2')}</h2>
          <p className="da-intro">{tx('how.intro')}</p>
        </Reveal>

        <div className="relative mt-[52px] grid gap-7 md:grid-cols-3 md:gap-0">
          <span aria-hidden className="absolute left-[16.66%] right-[16.66%] top-[22px] hidden h-px bg-line md:block" />
          {[1, 2, 3].map((n, i) => (
            <Reveal key={n} delay={i * 0.1}>
              <div className="relative z-[1] px-5 text-center">
                <span className="mx-auto mb-[18px] grid h-11 w-11 place-items-center rounded-full border-[3px] border-warm bg-sage text-base font-semibold text-white">
                  {n}
                </span>
                <h3 className="mb-[7px] font-ui text-[15px] font-semibold text-graphite">{tx(`how.s${n}.h`)}</h3>
                <p className="text-[13px] leading-[1.65] text-graphite-light">{tx(`how.s${n}.p`)}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
