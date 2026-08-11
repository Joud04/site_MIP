// Stubbed notification sink for form submissions.
//
// No email provider is wired here (no secrets required): submissions are
// validated, logged, and acknowledged. To send real emails later, replace the
// `transport` with an SMTP/API client that implements `send(record)` — the
// call site and the returned receipt shape stay the same.

function summarize(kind, d) {
  if (kind === 'contact') return `${d.subject} — ${d.name} <${d.email}> (${d.practice})`
  if (kind === 'subscribe') return `${d.target}/plan ${d.plan} — ${d.firstname} ${d.lastname} <${d.email}>`
  return kind
}

/**
 * @param {object}  [opts]
 * @param {Console} [opts.logger]  sink for the one-line audit log
 * @param {string}  [opts.to]      destination mailbox the stub pretends to notify
 */
export function createNotifier({ logger = console, to = 'info@myimplantpassport.com' } = {}) {
  const sent = []
  return {
    /** Records + logs a submission, returns a delivery receipt. */
    async notify(kind, data) {
      const record = {
        kind,
        to,
        at: new Date().toISOString(),
        summary: summarize(kind, data),
      }
      sent.push(record)
      logger.log(`[notify] ${kind} -> ${to}: ${record.summary}`)
      return { delivered: true, transport: 'stub', ...record }
    },
    /** In-memory log of everything notified (used by tests). */
    get sent() {
      return sent
    },
  }
}
