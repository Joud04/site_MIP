import { Link } from 'react-router-dom'
import Rich from './Rich'

/**
 * Renders the tuple-encoded rich-text bodies used by data/faq.js and
 * data/legal.js:
 *   ['p', html] · ['ul', [html]] · ['ol', [html]] · ['call', strong, rest]
 *   ['link', href, label]
 *
 * Extracted from Accordion.jsx so the FAQ answers and the legal documents
 * share one renderer.
 */
export default function Blocks({ blocks }) {
  return (
    <>
      {blocks.map((b, i) => {
        const [type] = b
        if (type === 'p') {
          return <Rich key={i} as="p" html={b[1]} className="mb-2.5 text-sm leading-[1.78] text-graphite-light [&_strong]:font-semibold [&_strong]:text-graphite" />
        }
        if (type === 'ul' || type === 'ol') {
          const List = type === 'ul' ? 'ul' : 'ol'
          return (
            <List
              key={i}
              className={`my-2 mb-2.5 pl-5 ${type === 'ul' ? 'list-disc' : 'list-decimal'} marker:text-sage`}
            >
              {b[1].map((li, j) => (
                <Rich key={j} as="li" html={li} className="mb-1 text-sm leading-[1.75] text-graphite-light [&_strong]:font-semibold [&_strong]:text-graphite" />
              ))}
            </List>
          )
        }
        if (type === 'call') {
          return (
            <div key={i} className="mt-2.5 rounded-r-lg border-l-[3px] border-sage bg-sage-light px-3.5 py-2.5 text-[13px] leading-[1.65] text-graphite-mid">
              <strong className="text-sage-dark">{b[1]}</strong>
              <Rich html={b[2]} className="[&_strong]:font-semibold [&_strong]:text-graphite" />
            </div>
          )
        }
        if (type === 'link') {
          const href = b[1]
          const cls = 'mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-sage transition-colors hover:text-sage-dark'
          return href.startsWith('http') ? (
            <a key={i} href={href} target="_blank" rel="noreferrer" className={cls}>{b[2]}</a>
          ) : (
            <Link key={i} to={href} className={cls}>{b[2]}</Link>
          )
        }
        return null
      })}
    </>
  )
}
