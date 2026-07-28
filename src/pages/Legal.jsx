import { Navigate } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import Blocks from '../components/showcase/Blocks'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { getLegal } from '../data/legal'

/**
 * Renders one legal document — CGV, mentions légales or politique de
 * confidentialité — from data/legal.js.
 *
 * Trello [Site] dDTMyJRS : « CGV : revoir, retirer partie 4 SEPA ». The former
 * Article 4 on SEPA direct debit is gone; article 4 is now « Prix et modalités
 * de paiement » and lists Stripe and PayPal only.
 */
const META = {
  cgv: { crumb: 'legal.crumb.cgv', title: 'legal.cgv.title', sub: 'legal.cgv.sub' },
  'mentions-legales': { crumb: 'legal.crumb.notice', title: 'legal.notice.title', sub: 'legal.notice.sub' },
  confidentialite: { crumb: 'legal.crumb.privacy', title: 'legal.privacy.title', sub: 'legal.privacy.sub' },
}

export default function Legal({ id }) {
  const { tx, lang } = useLang()
  const doc = getLegal(id)
  const meta = META[id]
  if (!doc || !meta) return <Navigate to="/" replace />

  const updated = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : lang, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(doc.updated))

  return (
    <>
      <PageHeader crumb={tx(meta.crumb)} title={tx(meta.title)} sub={tx(meta.sub)}>
        <span className="da-chip">
          {tx('legal.updated')} : {updated}
        </span>
      </PageHeader>

      <section className="da-section bg-offw">
        <div className="da-container grid gap-8 lg:grid-cols-[240px_1fr] lg:items-start">
          <nav className="rounded-da-lg border border-line-soft bg-white p-5 lg:sticky lg:top-[92px]">
            <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[1.2px] text-graphite-light">
              {tx('legal.summary')}
            </h2>
            <ol className="flex flex-col gap-1.5">
              {doc.sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="block text-[13px] leading-[1.5] text-graphite-light transition-colors hover:text-sage"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <main className="rounded-da-lg border border-line-soft bg-white p-7 md:p-10">
            {doc.draft && (
              <p className="mb-7 rounded-da border border-amber-text/20 bg-amber-bg px-4 py-3 text-[13px] leading-[1.65] text-amber-text">
                ⚖️ {tx('legal.draft')}
              </p>
            )}

            {doc.sections.map((s) => (
              <Reveal key={s.id}>
                <section id={s.id} className="mb-9 scroll-mt-[100px] last:mb-0">
                  <h2 className="mb-3 font-ui text-[17px] font-semibold leading-[1.35] text-graphite">{s.title}</h2>
                  <Blocks blocks={s.body} />
                </section>
              </Reveal>
            ))}
          </main>
        </div>
      </section>
    </>
  )
}
