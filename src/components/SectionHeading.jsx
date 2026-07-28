import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, lead, center = false, className = '' }) {
  return (
    <div className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}>
      {eyebrow && (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className="mt-5 text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={0.16}>
          <p className={`mt-5 text-lg leading-relaxed text-ink-soft ${center ? 'mx-auto' : ''}`}>{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
