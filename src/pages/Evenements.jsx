import { Link } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { getEvents, splitEvents, formatEventDate, formatEventTime } from '../data/events'

/**
 * Events page — Trello [Site] JrYxyeH1 (« affichage Événements » in the menu),
 * N6pqKxqO (« Enregistrer les webinaires et les archiver sur le site ») and
 * wj2euMsi (the 8 July session runs on Kmeet, not Zoom).
 */
function EventCard({ event, past }) {
  const { tx, lang } = useLang()
  const replay = past ? event.replayUrl : null

  return (
    <article className="flex h-full flex-col rounded-da-lg border border-line-soft bg-white p-6 transition-shadow duration-200 hover:shadow-da-sm">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-md bg-sage-light px-2.5 py-1 text-[11px] font-semibold text-sage-dark">
          {formatEventDate(event.date, lang)}
        </span>
        {!event.onSite && (
          <span className="rounded-md bg-steel-light px-2.5 py-1 text-[11px] font-semibold text-[#2E4A6A]">
            {formatEventTime(event.date, lang)}
          </span>
        )}
        <span className="rounded-md bg-offw px-2.5 py-1 text-[11px] font-semibold text-graphite-light">
          {tx('events.free')}
        </span>
      </div>

      <h3 className="mb-2 font-ui text-[17px] font-semibold leading-[1.3] text-graphite">{event.title}</h3>
      <p className="mb-4 text-[13px] leading-[1.7] text-graphite-light">{event.desc}</p>

      <dl className="mb-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
        <div>
          <dt className="text-graphite-light">{tx('events.platform')}</dt>
          <dd className="font-semibold text-graphite">{event.platform}</dd>
        </div>
        <div>
          <dt className="text-graphite-light">{tx('events.duration')}</dt>
          <dd className="font-semibold text-graphite">{event.duration}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-graphite-light">{event.speaker}</dt>
          <dd className="text-graphite-light">{event.audience}</dd>
        </div>
      </dl>

      <div className="mt-auto">
        {past ? (
          replay ? (
            <a href={replay} target="_blank" rel="noreferrer" className="da-btn-outline w-full text-center">
              ▶ {tx('events.watch')}
            </a>
          ) : (
            <span className="block rounded-da border border-dashed border-line px-4 py-2.5 text-center text-[13px] font-medium text-graphite-light">
              {tx('events.soon')}
            </span>
          )
        ) : event.registerUrl ? (
          <a href={event.registerUrl} target="_blank" rel="noreferrer" className="da-btn-primary w-full text-center">
            {tx('events.register')} →
          </a>
        ) : (
          <Link to="/contact" className="da-btn-primary w-full text-center">
            {tx('events.register')} →
          </Link>
        )}
      </div>
    </article>
  )
}

export default function Evenements() {
  const { tx, lang } = useLang()
  const { upcoming, past } = splitEvents(getEvents(lang))

  return (
    <>
      <PageHeader crumb={tx('events.crumb')} title={tx('events.title')} sub={tx('events.sub')} />

      <section className="da-section bg-offw">
        <div className="da-container">
          <Reveal>
            <span className="da-tag">{tx('events.upcoming')}</span>
          </Reveal>

          {upcoming.length ? (
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((e, i) => (
                <Reveal key={e.id} delay={i * 0.06} className="h-full">
                  <EventCard event={e} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-6 rounded-da-lg border border-dashed border-line bg-white px-6 py-10 text-center text-sm text-graphite-light">
              {tx('events.none')}
            </p>
          )}
        </div>
      </section>

      <section className="da-section">
        <div className="da-container">
          <Reveal>
            <span className="da-tag">{tx('events.replays')}</span>
            <p className="da-intro !mt-2">{tx('events.replay.note')}</p>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {past.map((e, i) => (
              <Reveal key={e.id} delay={i * 0.06} className="h-full">
                <EventCard event={e} past />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
