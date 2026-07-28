import { Link } from 'react-router-dom'
import Rich from './Rich'
import { useLang } from '../../i18n/LanguageContext'

/** Dark page hero shared by the Features and FAQ pages (.page-hero). */
export default function PageHeader({ crumb, title, sub, tag, center = false, children }) {
  const { tx } = useLang()
  return (
    <header className="da-hero-bg relative overflow-hidden px-7 pb-16 pt-[72px] text-white">
      <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-[360px] w-[360px] rounded-full bg-white/[.025]" />
      <div className={`relative z-[1] mx-auto max-w-da ${center ? 'text-center' : ''}`}>
        <nav className={`mb-5 flex items-center gap-2 text-xs text-white/45 ${center ? 'justify-center' : ''}`}>
          <Link to="/" className="transition-colors hover:text-white/75">{tx('fp.breadcrumb')}</Link>
          <span aria-hidden>›</span>
          <span>{crumb}</span>
        </nav>

        {tag && <span className="da-tag !text-sage-pale">{tag}</span>}

        <Rich
          as="h1"
          html={title}
          className={`mb-4 max-w-[620px] font-ui text-[clamp(26px,4vw,44px)] font-semibold leading-[1.14] text-white
                      [&_em]:not-italic [&_em]:text-sage-pale ${center ? 'mx-auto' : ''}`}
        />

        <p className={`mb-8 max-w-[520px] text-base leading-[1.75] text-white/65 ${center ? 'mx-auto' : ''}`}>{sub}</p>

        {children}
      </div>
    </header>
  )
}
