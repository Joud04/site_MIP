import { useState } from 'react'
import PageHeader from '../components/showcase/PageHeader'
import Field from '../components/showcase/Field'
import Consent from '../components/showcase/Consent'
import Reveal from '../components/Reveal'
import { useLang } from '../i18n/LanguageContext'
import { apiEnabled, postJson } from '../lib/api'

/**
 * Contact page — Trello [Site] auvUJSpy :
 *   « Contact : ajouter champ cabinet + afficher limite de caractères du message »
 * and Trello [Site] JrYxyeH1, which replaces « L'équipe » with « Contact » in
 * the main menu.
 *
 * Posts to POST /api/contact when VITE_API_URL is configured (see src/lib/api).
 * Without an API origin the form validates and confirms locally, so the static
 * build keeps working.
 */
const EMAIL = 'info@myimplantpassport.com'
const PHONE = '+33 1 84 60 30 60'
const ADDRESS = '83 boulevard Exelmans, 75016 Paris'
const MESSAGE_MAX = 1000

const EMPTY = {
  name: '',
  practice: '',
  email: '',
  phone: '',
  subject: 'demo',
  message: '',
}

export default function Contact() {
  const { tx } = useLang()
  const [form, setForm] = useState(EMPTY)
  const [terms, setTerms] = useState(false)
  const [news, setNews] = useState(false)
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setErr(false)
    try {
      if (apiEnabled()) {
        await postJson('/api/contact', { ...form, terms, newsletter: news })
      }
      setSent(true)
    } catch {
      setErr(true)
    } finally {
      setBusy(false)
    }
  }

  function reset() {
    setForm(EMPTY)
    setTerms(false)
    setNews(false)
    setSent(false)
    setErr(false)
  }

  const subjects = [
    { value: 'demo', label: tx('contact.s.demo') },
    { value: 'quote', label: tx('contact.s.quote') },
    { value: 'support', label: tx('contact.s.support') },
    { value: 'other', label: tx('contact.s.other') },
  ]

  return (
    <>
      <PageHeader crumb={tx('contact.crumb')} title={tx('contact.title')} sub={tx('contact.sub')} />

      <section className="da-section bg-offw">
        <div className="da-container grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <Reveal>
            <div className="rounded-da-lg border border-line-soft bg-white p-7 shadow-da-xs md:p-9">
              {sent ? (
                <div className="py-10 text-center">
                  <div className="mb-4 text-5xl" aria-hidden>✅</div>
                  <h2 className="mb-2 font-ui text-xl font-semibold text-graphite">{tx('contact.sent.h')}</h2>
                  <p className="mx-auto mb-6 max-w-[380px] text-sm leading-[1.7] text-graphite-light">
                    {tx('contact.sent.p')}
                  </p>
                  <button type="button" onClick={reset} className="da-btn-outline">
                    {tx('contact.sent.again')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label={tx('contact.f.name')}
                      name="name"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={set('name')}
                    />
                    {/* Champ « cabinet » — ticket auvUJSpy */}
                    <Field
                      label={tx('contact.f.practice')}
                      help={tx('contact.f.practice.help')}
                      name="practice"
                      autoComplete="organization"
                      required
                      value={form.practice}
                      onChange={set('practice')}
                    />
                    <Field
                      label={tx('contact.f.email')}
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                    />
                    <Field
                      label={tx('contact.f.phone')}
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      optional
                      value={form.phone}
                      onChange={set('phone')}
                    />
                  </div>

                  <Field
                    label={tx('contact.f.subject')}
                    name="subject"
                    options={subjects}
                    value={form.subject}
                    onChange={set('subject')}
                  />

                  {/* Compteur de caractères — ticket auvUJSpy */}
                  <Field
                    label={tx('contact.f.message')}
                    name="message"
                    rows={7}
                    required
                    counter
                    maxLength={MESSAGE_MAX}
                    value={form.message}
                    onChange={set('message')}
                  />

                  <Consent
                    termsKey="consent.privacy"
                    cgv={terms}
                    onCgv={setTerms}
                    news={news}
                    onNews={setNews}
                  />

                  {err && (
                    <p role="alert" className="rounded-da bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
                      {tx('contact.error')}
                    </p>
                  )}

                  <button type="submit" disabled={busy} className="da-btn-primary w-full disabled:opacity-60">
                    {tx('contact.submit')}
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="rounded-da-lg border border-line-soft bg-white p-7">
              <h2 className="mb-4 font-ui text-base font-semibold text-graphite">{tx('contact.side.h')}</h2>

              <a
                href={`mailto:${EMAIL}`}
                className="mb-2.5 flex items-center gap-3 rounded-da border border-line-soft px-3.5 py-3 text-[13px] font-medium text-graphite transition-colors hover:border-sage hover:bg-sage-light"
              >
                <span aria-hidden>✉️</span>
                {EMAIL}
              </a>
              <a
                href={`tel:${PHONE.replace(/\s/g, '')}`}
                className="mb-2.5 flex items-center gap-3 rounded-da border border-line-soft px-3.5 py-3 text-[13px] font-medium text-graphite transition-colors hover:border-sage hover:bg-sage-light"
              >
                <span aria-hidden>📞</span>
                {PHONE}
              </a>

              <div className="mb-4 flex items-start gap-3 rounded-da border border-line-soft px-3.5 py-3 text-[13px] text-graphite-light">
                <span aria-hidden>📍</span>
                <span>
                  <span className="block font-semibold text-graphite">{tx('contact.side.address')}</span>
                  {ADDRESS}
                </span>
              </div>

              <p className="rounded-da bg-offw px-3.5 py-3 text-xs leading-[1.6] text-graphite-light">
                🕘 {tx('contact.side.hours')}
              </p>
            </aside>
          </Reveal>
        </div>
      </section>
    </>
  )
}
