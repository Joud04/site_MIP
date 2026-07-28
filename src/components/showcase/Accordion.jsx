import { AnimatePresence, motion } from 'framer-motion'
import Blocks from './Blocks'

const TAG_TONES = {
  legal: 'bg-steel-light text-[#2E4A6A]',
  tip: 'bg-sage-light text-sage-dark',
  warning: 'bg-clay-bg text-clay-text',
}

/** Accordion item ported from the .faq-item toggle in mip_faq.html. */
export default function Accordion({ item, open, onToggle }) {
  return (
    <div
      className={`mb-1.5 overflow-hidden rounded-da border bg-white transition-colors duration-200 ${
        open ? 'border-sage-mid shadow-da-xs' : 'border-line-soft hover:border-sage-mid'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-3 px-5 py-4 text-left font-ui text-sm font-semibold leading-[1.4] text-graphite transition-colors hover:bg-offw"
      >
        {item.q}
        <span
          className={`mt-px shrink-0 text-lg text-sage transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
          aria-hidden
        >
          +
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-line-soft px-5 pb-5 pt-3.5">
              {item.tag && (
                <span className={`mb-3 inline-flex items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-[11px] font-semibold ${TAG_TONES[item.tag.tone]}`}>
                  {item.tag.text}
                </span>
              )}
              <Blocks blocks={item.body} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
