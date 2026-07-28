import { useId } from 'react'
import { useLang } from '../../i18n/LanguageContext'

const BASE =
  'w-full rounded-da border border-line bg-white px-3.5 py-2.5 font-ui text-sm text-graphite ' +
  'transition-colors duration-150 placeholder:text-graphite-light/60 ' +
  'focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20'

/**
 * Labelled form control shared by the Contact and Souscrire forms.
 * Renders an <input>, a <select> (pass `options`) or a <textarea> (pass `rows`).
 *
 * `counter` shows a live "n / max caractères" readout — Trello [Site] auvUJSpy
 * « Contact : ajouter champ cabinet + afficher limite de caractères du message ».
 */
export default function Field({
  label,
  help,
  required = false,
  optional = false,
  options,
  rows,
  counter = false,
  value,
  maxLength,
  className = '',
  ...props
}) {
  const id = useId()
  const { tx } = useLang()
  const atLimit = counter && maxLength != null && String(value ?? '').length >= maxLength

  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="font-ui text-[13px] font-semibold text-graphite">
        {label}
        {required && <span className="ml-0.5 text-clay-text" aria-hidden>*</span>}
        {optional && <span className="ml-1.5 font-normal text-graphite-light">({tx('sub.f.optional')})</span>}
      </label>

      {options ? (
        <select id={id} required={required} value={value} className={BASE} {...props}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      ) : rows ? (
        <textarea
          id={id}
          rows={rows}
          required={required}
          value={value}
          maxLength={maxLength}
          className={`${BASE} resize-y leading-[1.7]`}
          {...props}
        />
      ) : (
        <input id={id} required={required} value={value} maxLength={maxLength} className={BASE} {...props} />
      )}

      <div className="flex items-start justify-between gap-3">
        {help ? <p className="text-xs leading-[1.55] text-graphite-light">{help}</p> : <span />}
        {counter && maxLength != null && (
          <p
            aria-live="polite"
            className={`shrink-0 text-xs tabular-nums ${atLimit ? 'font-semibold text-clay-text' : 'text-graphite-light'}`}
          >
            {String(value ?? '').length} / {maxLength} {atLimit ? `— ${tx('contact.counter.max')}` : tx('contact.counter')}
          </p>
        )}
      </div>
    </div>
  )
}
