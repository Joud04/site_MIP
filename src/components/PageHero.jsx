import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-mesh-brand opacity-80" />
      <div className="pointer-events-none absolute inset-0 bg-grain opacity-[0.05]" />
      <div className="container-edge relative py-20 text-center lg:py-28">
        <Reveal><span className="eyebrow">{eyebrow}</span></Reveal>
        <Reveal delay={0.08}>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </Reveal>
        {lead && (
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{lead}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
