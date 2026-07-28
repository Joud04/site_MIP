import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/showcase/PageHeader'
import Accordion from '../components/showcase/Accordion'
import { useLang } from '../i18n/LanguageContext'
import { getFaq } from '../data/faq'

const EMAIL = 'info@myimplantpassport.com'

/** Flattens an answer into searchable plain text (markup stripped). */
function plainText(item) {
  const chunks = [item.q, item.tag?.text ?? '']
  for (const b of item.body) {
    if (b[0] === 'ul' || b[0] === 'ol') chunks.push(b[1].join(' '))
    else chunks.push(b.slice(1).join(' '))
  }
  return chunks.join(' ').replace(/<[^>]+>/g, '').toLowerCase()
}

export default function Faq() {
  const { lang, tx } = useLang()
  const sections = getFaq(lang)
  const [query, setQuery] = useState('')
  const [openKey, setOpenKey] = useState(null)

  const indexed = useMemo(
    () => sections.map((s) => ({ ...s, items: s.items.map((it) => ({ ...it, _text: plainText(it) })) })),
    [sections],
  )

  const q = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    if (!q) return indexed
    return indexed
      .map((s) => ({ ...s, items: s.items.filter((it) => it._text.includes(q)) }))
      .filter((s) => s.items.length > 0)
  }, [indexed, q])

  const total = filtered.reduce((n, s) => n + s.items.length, 0)

  return (
    <>
      <PageHeader center crumb={tx('nav.faq')} tag={tx('faqp.tag')} title={tx('faqp.title')} sub={tx('faqp.sub')}>
        <div className="relative mx-auto max-w-[480px]">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx('faqp.search')}
            aria-label={tx('faqp.search')}
            className="w-full rounded-da bg-white px-4 py-3.5 pr-12 text-sm text-graphite shadow-[0_4px_20px_rgba(0,0,0,.15)]
                       outline-none placeholder:text-graphite-light focus:ring-2 focus:ring-sage"
          />
          <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-lg text-graphite-light" aria-hidden>
            🔍
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto grid max-w-da items-start gap-12 px-7 py-14 lg:grid-cols-[220px_1fr]">
        {/* Sidebar */}
        <aside className="sticky top-[92px] hidden lg:block">
          <div className="mb-3.5 text-[11px] font-bold uppercase tracking-[1.2px] text-graphite-light">{tx('faqp.topics')}</div>
          <nav className="flex flex-col gap-0.5">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="flex items-center gap-2 rounded-[7px] px-2.5 py-[7px] text-[13px] text-graphite-light transition-colors hover:bg-offw hover:text-graphite"
              >
                <span aria-hidden>{s.icon}</span> {s.title}
              </a>
            ))}
          </nav>

          <div className="mt-7 rounded-da-lg bg-gradient-to-br from-[#2C3B3A] to-[#3D5248] p-5 text-white">
            <h4 className="mb-2 font-ui text-sm font-semibold">{tx('faqp.still.h')}</h4>
            <p className="mb-3.5 text-[13px] leading-[1.6] text-white/65">{tx('faqp.still.p')}</p>
            <Link
              to="/contact"
              className="block rounded-lg bg-sage py-2.5 text-center text-[13px] font-semibold text-white transition-colors hover:bg-sage-dark"
            >
              {tx('faqp.contact')}
            </Link>
          </div>
        </aside>

        {/* Content */}
        <main>
          {filtered.map((s) => (
            <section key={s.id} id={s.id} className="mb-14 scroll-mt-[140px] last:mb-0">
              <div className="mb-5 flex items-center gap-3 border-b-[1.5px] border-line-soft pb-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-sage-light text-xl" aria-hidden>
                  {s.icon}
                </span>
                <h2 className="font-ui text-[17px] font-semibold text-graphite">{s.title}</h2>
                <span className="ml-auto whitespace-nowrap text-xs text-graphite-light">
                  {s.items.length} {tx('faqp.questions')}
                </span>
              </div>

              {s.items.map((item) => {
                const key = `${s.id}-${item.q}`
                return (
                  <Accordion
                    key={key}
                    item={item}
                    open={openKey === key}
                    onToggle={() => setOpenKey((k) => (k === key ? null : key))}
                  />
                )
              })}
            </section>
          ))}

          {total === 0 && (
            <div className="py-16 text-center text-graphite-light">
              <div className="mb-3 text-4xl" aria-hidden>🔍</div>
              <p className="mb-1.5 text-[15px] font-semibold text-graphite">{tx('faqp.none.h')}</p>
              <p className="text-sm">{tx('faqp.none.p')}</p>
              <Link to="/contact" className="da-btn-primary mt-4">{tx('faqp.contact')}</Link>
            </div>
          )}

          {total > 0 && (
            <div className="mt-12 rounded-da-lg bg-gradient-to-br from-sage-light to-[#E8F0EF] p-9 text-center">
              <h3 className="mb-2 font-ui text-lg font-semibold text-graphite">{tx('faqp.still.h')}</h3>
              <p className="mx-auto mb-5 max-w-[400px] text-sm leading-[1.7] text-graphite-light">{tx('faqp.still.p')}</p>
              <div className="flex flex-wrap justify-center gap-2.5">
                <Link to="/contact" className="da-btn-primary">{tx('faqp.contact')}</Link>
                <a href={`mailto:${EMAIL}`} className="da-btn-outline">{EMAIL}</a>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  )
}
