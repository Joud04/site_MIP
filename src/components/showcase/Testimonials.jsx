import Reveal from '../Reveal'
import { useLang } from '../../i18n/LanguageContext'
import { GOOGLE_REVIEWS, GOOGLE_PLACE_URL } from '../../data/reviews'

/**
 * Section témoignages de la landing — désormais alimentée par les vrais avis
 * Google (src/data/reviews.js), Trello [Landing] « Avis Google ». Les anciens
 * témoignages fictifs ont été retirés : tant qu'aucun avis réel n'est fourni,
 * un emplacement réservé balisé est affiché — aucun avis n'est inventé.
 */
function initialsOf(name = '') {
  const parts = name.split(/\s+/).filter(Boolean).slice(0, 2)
  const letters = parts.map((w) => w[0]?.toUpperCase() ?? '').join('')
  return letters || '★'
}

function Stars({ rating }) {
  const n = Math.max(0, Math.min(5, Math.round(rating || 0)))
  return (
    <div className="mb-2.5 text-[15px] text-[#C8A840]" aria-label={`${n}/5`}>
      {'★'.repeat(n)}
      <span className="text-line">{'★'.repeat(5 - n)}</span>
    </div>
  )
}

export default function Testimonials() {
  const { tx } = useLang()
  const hasReviews = GOOGLE_REVIEWS.length > 0

  return (
    <section id="temoignages" className="da-section bg-offw">
      <div className="da-container">
        <Reveal>
          <span className="da-tag">{tx('testi.tag')}</span>
          <h2 className="da-h2">{tx('testi.h2')}</h2>
        </Reveal>

        {hasReviews ? (
          <div className="mt-11 grid gap-4 md:grid-cols-3">
            {GOOGLE_REVIEWS.map((r, i) => (
              <Reveal key={`${r.author}-${i}`} delay={i * 0.08} className="h-full">
                <figure className="h-full rounded-da-lg border border-line-soft bg-white p-6">
                  <Stars rating={r.rating} />
                  <blockquote className="mb-4 text-sm italic leading-[1.72] text-graphite">{r.quote}</blockquote>
                  <figcaption className="flex items-center gap-2.5">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sage-light text-[13px] font-semibold text-sage">
                      {initialsOf(r.author)}
                    </span>
                    <span>
                      <span className="block text-[13px] font-semibold text-graphite">{r.author}</span>
                      {r.role && <span className="block text-xs text-graphite-light">{r.role}</span>}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          /* Trello [Landing] « Avis Google » — emplacement réservé, à remplir dans
             src/data/reviews.js. Aucun avis fictif n'est affiché. */
          <Reveal className="mt-11">
            <div className="mx-auto max-w-[560px] rounded-da-lg border border-dashed border-line bg-white p-8 text-center text-sm leading-[1.7] text-graphite-light">
              Emplacement réservé à nos avis Google.
              {GOOGLE_PLACE_URL && (
                <>
                  {' '}
                  <a
                    href={GOOGLE_PLACE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-sage underline underline-offset-2"
                  >
                    Voir notre fiche Google →
                  </a>
                </>
              )}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  )
}
