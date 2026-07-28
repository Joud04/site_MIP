import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

/**
 * GDPR consent block used by the Contact and Souscrire forms.
 *
 * Trello [Site] gxu0mvHn : « RGPD : case "j'accepte de souscrire aux actualités
 *   de MIP" (formulation à valider par les avocats) ».
 *
 * Both boxes are unticked by default and the newsletter box is strictly
 * optional and independent from the contractual acceptance — a pre-ticked or
 * bundled box would not constitute valid consent under Article 4(11) GDPR.
 *
 * The wording is still pending counsel's review; the reminder is rendered in
 * development builds only so it never reaches a visitor.
 */
function Box({ checked, onChange, required, children }) {
  return (
    <label className="flex cursor-pointer items-start gap-2.5">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        required={required}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-sage"
      />
      <span className="text-[13px] leading-[1.6] text-graphite-mid">{children}</span>
    </label>
  )
}

export default function Consent({ cgv, onCgv, news, onNews, termsKey = 'consent.cgv' }) {
  const { tx } = useLang()
  return (
    <div className="flex flex-col gap-3 rounded-da border border-line-soft bg-offw p-4">
      <Box checked={cgv} onChange={onCgv} required>
        <Rich
          html={tx(termsKey)}
          className="[&_a]:font-semibold [&_a]:text-sage [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-sage-dark"
        />
        <span className="ml-0.5 text-clay-text" aria-hidden>*</span>
      </Box>

      <div className="h-px bg-line-soft" />

      <Box checked={news} onChange={onNews}>
        {tx('consent.news')}
        <span className="mt-1 block text-xs text-graphite-light">{tx('consent.news.help')}</span>
      </Box>

      {import.meta.env.DEV && (
        <p className="rounded border border-amber-text/25 bg-amber-bg px-2.5 py-1.5 text-[11px] font-medium text-amber-text">
          ⚖️ {tx('consent.pending')}
        </p>
      )}
    </div>
  )
}
