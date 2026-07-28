import { useState } from 'react'
import { IconCheckSimple } from './Icons'
import { IconArrow } from './Icons'
import { useLang } from '../i18n/LanguageContext'

function Field({ label, name, type = 'text', required, value, onChange }) {
  return (
    <label className="group flex flex-col gap-2">
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-ink-muted">
        {label} {required && <span className="text-brand-500">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="w-full rounded-2xl border border-brand-200 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition-all duration-200 placeholder:text-ink-muted/60 focus:border-brand-400 focus:ring-4 focus:ring-brand-400/15"
      />
    </label>
  )
}

export default function DemoForm() {
  const { t } = useLang()
  const f = t.home.form
  const [data, setData] = useState({ firstName: '', lastName: '', email: '', phone: '', company: '', role: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setData((d) => ({ ...d, [e.target.name]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-4xl border border-brand-200 bg-brand-50/60 px-8 py-16 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-500 text-cream shadow-lift">
          <IconCheckSimple className="h-8 w-8" />
        </span>
        <p className="max-w-md text-lg font-medium text-brand-800">{f.success}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <Field label={f.fields.firstName} name="firstName" required value={data.firstName} onChange={onChange} />
      <Field label={f.fields.lastName} name="lastName" required value={data.lastName} onChange={onChange} />
      <Field label={f.fields.email} name="email" type="email" required value={data.email} onChange={onChange} />
      <Field label={f.fields.phone} name="phone" type="tel" value={data.phone} onChange={onChange} />
      <Field label={f.fields.company} name="company" value={data.company} onChange={onChange} />
      <Field label={f.fields.role} name="role" value={data.role} onChange={onChange} />
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary group w-full justify-center sm:w-auto">
          {f.submit}
          <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  )
}
