/**
 * Product mock-ups from `mip_features.html` (.visual blocks), rebuilt as
 * self-contained React components on the DA v2 tokens.
 */

function Window({ title, children }) {
  return (
    <div className="overflow-hidden rounded-da-lg border border-line-soft bg-white shadow-da-md">
      <div className="flex items-center gap-1.5 border-b border-line-soft bg-offw px-4 py-3">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="ml-1 text-[11px] text-graphite-light">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

function ScanVisual() {
  const steps = [
    { icon: '📷', h: 'Scan du datamatrix', p: 'Boîte Straumann BLT Ø4.1mm — Lot #STR-4892-B', time: '2 secondes', done: true },
    { icon: '🗄️', h: 'Données auto-complétées', p: 'Marque · Référence · Lot · Ø · Longueur · Stérilisation', time: 'Instantané', done: true },
    { icon: '👤', h: 'Associé au patient', p: 'M. Bernard · Dent 36 · 14 juin 2026', time: 'Enregistré', done: true },
    { icon: '📄', h: 'Passeport généré', p: 'QR code patient disponible — partageable immédiatement', done: false },
  ]
  return (
    <Window title="MIP — Scan d'implant">
      <div className="flex flex-col gap-3">
        {steps.map((s) => (
          <div
            key={s.h}
            className={`flex items-start gap-3 rounded-da border p-3 ${
              s.done ? 'border-sage-mid bg-sage-light' : 'border-line-soft bg-warm'
            }`}
          >
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-base ${
                s.done ? 'bg-sage' : 'bg-sage-light'
              }`}
              aria-hidden
            >
              {s.icon}
            </span>
            <div>
              <h5 className="mb-0.5 font-ui text-[13px] font-semibold text-graphite">{s.h}</h5>
              <p className="text-xs text-graphite-light">{s.p}</p>
              {s.time && (
                <span className="mt-1 inline-block rounded bg-sage-light px-2 py-0.5 text-[11px] font-bold text-sage">{s.time}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Window>
  )
}

function StockVisual() {
  const items = [
    { brand: 'Straumann', ref: 'BLT Ø4.1 · 10mm', pct: 72, count: '9 unités', tone: 'bg-sage' },
    { brand: 'Nobel', ref: 'Active Ø3.5 · 11.5mm', pct: 50, count: '6 unités', tone: 'bg-sage' },
    { brand: 'Zimmer', ref: 'TSV Ø4.7 · 10mm', pct: 18, count: '2 unités ⚠', tone: 'bg-[#D4834A]', low: true },
    { brand: 'Dentsply', ref: 'Astra Ø4.0 · 9mm', pct: 62, count: '8 unités', tone: 'bg-sage' },
  ]
  return (
    <Window title="MIP — Gestion des stocks">
      <div className="mb-3 grid grid-cols-2 gap-2">
        {items.map((i) => (
          <div key={i.brand} className="rounded-da bg-offw p-3">
            <div className="mb-1 text-[11px] font-semibold uppercase tracking-[.8px] text-graphite-light">{i.brand}</div>
            <div className="mb-1.5 text-[13px] font-semibold text-graphite">{i.ref}</div>
            <div className="mb-1 h-1 rounded-sm bg-line">
              <div className={`h-1 rounded-sm ${i.tone}`} style={{ width: `${i.pct}%` }} />
            </div>
            <div className={`text-[11px] ${i.low ? 'font-semibold text-[#D4834A]' : 'text-graphite-light'}`}>{i.count}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-da border border-[#EDD98A] bg-amber-bg px-3 py-2.5 text-xs text-amber-text">
        <span aria-hidden>💡</span>
        <span>
          <strong className="font-semibold">Suggestion IA :</strong> Commander Zimmer TSV Ø4.7 — vous en posez en moyenne
          3/semaine. Délai fournisseur estimé : 3 jours ouvrés.
        </span>
      </div>
    </Window>
  )
}

function MaterioVisual() {
  const patients = [
    ['M. Bernard', 'Posé le 14/06/2026'],
    ['Mme Fontaine', 'Posé le 02/06/2026'],
    ['M. Garnier', 'Posé le 28/05/2026'],
  ]
  return (
    <Window title="MIP — Matériovigilance">
      <div className="mb-3 flex items-start gap-2.5 rounded-da border border-[#EDAAA0] bg-clay-bg px-3.5 py-3">
        <span className="shrink-0 text-lg" aria-hidden>🚨</span>
        <div>
          <h5 className="mb-0.5 font-ui text-[13px] font-semibold text-clay-text">Rappel produit reçu</h5>
          <p className="text-xs text-[#A0413A]">Straumann BLT — Lot #STR-4892-B · Défaut de stérilisation signalé le 18 juin 2026</p>
        </div>
      </div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.8px] text-graphite-light">Patients concernés identifiés</p>
      <div className="flex flex-col gap-1.5">
        {patients.map(([name, date]) => (
          <div key={name} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-offw px-3 py-2.5 text-[13px]">
            <span className="font-medium text-graphite">{name}</span>
            <span className="text-xs text-graphite-light">{date}</span>
            <span className="rounded bg-clay-bg px-2 py-0.5 text-[11px] font-semibold text-clay-text">À contacter</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-da bg-sage-light px-3.5 py-2.5 text-xs text-sage-dark">
        <span aria-hidden>⏱️</span>
        <span>3 patients identifiés en <strong className="font-bold">8 secondes</strong> — liste exportée en PDF</span>
      </div>
    </Window>
  )
}

function RapportsVisual() {
  const rows = [
    ['Straumann', 88, 44],
    ['Nobel', 62, 31],
    ['Zimmer', 46, 23],
    ['Dentsply', 34, 17],
    ['Autres', 18, 9],
  ]
  const filters = ['Toutes marques', 'Straumann', 'Nobel', 'Zimmer', 'Ø 4.1mm']
  return (
    <Window title="MIP — Rapports · Juin 2026">
      <div className="mb-3 flex flex-wrap gap-1.5">
        {filters.map((f, i) => (
          <span
            key={f}
            className={`rounded-md border px-2.5 py-1 text-[11px] ${
              i === 0 ? 'border-sage bg-sage text-white' : 'border-line bg-white text-graphite-light'
            }`}
          >
            {f}
          </span>
        ))}
      </div>
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[.8px] text-graphite-light">Implants posés — 6 derniers mois</p>
      <div className="flex flex-col gap-1">
        {rows.map(([brand, pct, count]) => (
          <div key={brand} className="flex items-center gap-2 rounded-lg bg-offw px-2.5 py-2">
            <span className="min-w-[80px] text-xs font-semibold text-graphite">{brand}</span>
            <span className="h-1.5 flex-1 rounded-sm bg-line">
              <span className="block h-1.5 rounded-sm bg-sage" style={{ width: `${pct}%` }} />
            </span>
            <span className="min-w-[30px] text-right text-xs font-semibold text-graphite-mid">{count}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <div className="flex-1 rounded-lg bg-offw p-2.5 text-center">
          <div className="font-ui text-[22px] font-semibold text-graphite">124</div>
          <div className="text-[11px] text-graphite-light">implants tracés</div>
        </div>
        <div className="flex-1 rounded-lg bg-sage-light p-2.5 text-center">
          <div className="font-ui text-[22px] font-semibold text-sage">100%</div>
          <div className="text-[11px] text-sage-dark">conformité MDR</div>
        </div>
      </div>
    </Window>
  )
}

function AccesVisual() {
  const prat = ['✏️ Ajouter un implant', '📁 Voir tous les dossiers', '📊 Accès aux rapports', '🔔 Alertes stock & rappels', '⚙️ Gérer les accès']
  const pat = ['👁️ Voir son passeport', '⬇️ Télécharger en PDF', '🕘 Historique des actes', '🔒 Accès sécurisé', '🆓 Gratuit, à vie']
  return (
    <Window title="MIP — Double accès">
      <div className="grid gap-2.5 sm:grid-cols-2">
        {[
          { role: 'Praticien', icon: '🩺', tone: 'text-sage', items: prat },
          { role: 'Patient', icon: '👤', tone: 'text-steel', items: pat },
        ].map((col) => (
          <div key={col.role} className="rounded-da border border-line-soft p-3.5">
            <div className={`mb-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[1px] ${col.tone}`}>
              <span aria-hidden>{col.icon}</span> {col.role}
            </div>
            {col.items.map((it) => (
              <div key={it} className="border-b border-line-soft py-1.5 text-xs text-graphite-light last:border-0">
                {it}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-sage-light px-2.5 py-2 text-[11px] text-sage-dark">
        <span aria-hidden>🔗</span> Partager avec Dr. Lefèvre (orthodontiste) — QR code généré · Accès 48h
      </div>
    </Window>
  )
}

function IntegrationVisual() {
  const logos = [
    { n: 'WeClever', on: true },
    { n: 'Logos', on: true },
    { n: 'Veasy', on: true },
    { n: 'Julie Sol.', on: true },
    { n: 'Votre logi.', on: false },
    { n: 'Via API', on: false },
  ]
  return (
    <Window title="MIP — Intégrations">
      <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[.8px] text-graphite-light">Logiciels connectés</p>
      <div className="mb-3 grid grid-cols-3 gap-2">
        {logos.map((l) => (
          <div
            key={l.n}
            className={`rounded-da border p-2.5 text-center text-xs font-semibold ${
              l.on ? 'border-sage-mid bg-sage-light text-sage-dark' : 'border-line-soft bg-offw text-graphite-mid'
            }`}
          >
            <span className="mb-1 block text-base" aria-hidden>{l.on ? '🔌' : '➕'}</span>
            {l.n}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 rounded-da bg-offw px-3.5 py-2.5 text-xs text-graphite-light">
        <span className="shrink-0 text-base" aria-hidden>🔄</span>
        <span>
          <strong className="font-semibold text-graphite">Synchronisation bidirectionnelle</strong> — Les données implantaires
          saisies dans MIP apparaissent automatiquement dans votre logiciel de cabinet, et inversement.
        </span>
      </div>
    </Window>
  )
}

const VISUALS = {
  scan: ScanVisual,
  stock: StockVisual,
  materio: MaterioVisual,
  rapports: RapportsVisual,
  acces: AccesVisual,
  integration: IntegrationVisual,
}

export default function FeatureVisual({ name }) {
  const Cmp = VISUALS[name]
  return Cmp ? <Cmp /> : null
}
