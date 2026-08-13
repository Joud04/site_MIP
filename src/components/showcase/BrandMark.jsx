import { Link } from 'react-router-dom'

/**
 * Wordmark + passport glyph, restyled on the DA v2 sage palette.
 * Replaces the remote Wix-hosted <img> the artifacts pointed at, so the
 * build stays fully self-contained.
 */
export default function BrandMark({ light = false, onClick, className = '' }) {
  return (
    <Link to="/" onClick={onClick} className={`group inline-flex items-center gap-2.5 ${className}`}>
      {/* Trello [Landing] « Header — logo MIP en haut à gauche » : EN ATTENTE de l'asset.
          Quand le logo officiel sera déposé dans `public/` (ex. public/logo.svg,
          carré ~36×36px, fond transparent), remplacer le bloc <span> ci-dessous par :
            <img src="/logo.svg" alt="My Implant Passport" className="h-9 w-9 shrink-0" />
          (le wordmark texte à droite peut alors être retiré si le logo l'inclut). */}
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-[9px] transition-transform duration-200 group-hover:-rotate-6
                    ${light ? 'bg-sage-pale/15 text-sage-pale' : 'bg-sage text-white'}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M12 8.5v6" />
          <path d="M9.5 9.5l2.5-1 2.5 1" />
          <path d="M9.8 13.5h4.4" />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className={`font-ui text-[15px] font-semibold tracking-[-0.2px] ${light ? 'text-white/80' : 'text-graphite'}`}>
          My Implant Passport
        </span>
        <span className={`text-[10px] font-medium uppercase tracking-[1.4px] ${light ? 'text-white/25' : 'text-graphite-light'}`}>
          Trace. Predict. Protect.
        </span>
      </span>
    </Link>
  )
}
