import { Link } from 'react-router-dom'
import Reveal from '../Reveal'
import { useLang } from '../../i18n/LanguageContext'

const EMAIL = 'info@myimplantpassport.com'

export default function CtaSection() {
  const { tx } = useLang()
  return (
    <section id="cta" className="scroll-mt-20 bg-gradient-to-br from-sage-light to-steel-light px-7 py-20">
      <Reveal className="mx-auto max-w-[560px] text-center">
        <span className="da-tag">{tx('cta.tag')}</span>
        <h2 className="da-h2 mb-2.5">{tx('cta.h2')}</h2>
        <p className="mb-8 text-base leading-[1.75] text-graphite-light">{tx('cta.p')}</p>

        <div className="rounded-da-lg border border-line-soft bg-white p-8 shadow-da-md">
          <div className="flex flex-col gap-2.5">
            <Link
              to="/souscrire"
              className="flex flex-col items-center gap-0.5 rounded-da bg-sage px-5 py-4 text-[15px] font-semibold text-white
                         transition-all duration-200 hover:-translate-y-px hover:bg-sage-dark"
            >
              {tx('cta.b1.main')}
              <span className="text-xs font-normal opacity-75">{tx('cta.b1.sub')}</span>
            </Link>
            <Link
              to="/contact"
              className="flex flex-col items-center gap-0.5 rounded-da border border-line bg-offw px-5 py-4 text-[15px] font-semibold text-graphite
                         transition-all duration-200 hover:border-graphite-mid"
            >
              {tx('cta.b2.main')}
              <span className="text-xs font-normal opacity-75">{tx('cta.b2.sub')}</span>
            </Link>
          </div>

          <div className="my-2.5 flex items-center gap-3 text-xs text-graphite-light before:h-px before:flex-1 before:bg-line before:content-[''] after:h-px after:flex-1 after:bg-line after:content-['']">
            {tx('cta.or')}
          </div>

          <a
            href={`mailto:${EMAIL}`}
            className="block rounded-da border-[1.5px] border-dashed border-line px-3 py-3 text-sm font-semibold text-sage
                       transition-colors duration-200 hover:border-sage hover:bg-sage-light"
          >
            ✉️ {EMAIL}
          </a>
          <p className="mt-2.5 text-xs leading-[1.6] text-graphite-light">{tx('cta.reassure')}</p>
        </div>

        {/* Trello [Landing] « Bas de page — retirer mentions décret/MDR/adresse » :
            seules la garantie d'hébergement France (cta.t1) reste ; les mentions
            Décret (cta.t2), MDR (cta.t3) et l'adresse postale ont été retirées. */}
        <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs text-graphite-light">
          <span>🇫🇷 {tx('cta.t1')}</span>
        </div>
      </Reveal>
    </section>
  )
}
