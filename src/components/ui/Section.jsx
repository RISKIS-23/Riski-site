import useReveal from '../../hooks/useReveal'

export default function Section({ id, eyebrow, title, subtitle, children, className = '' }) {
  const ref = useReveal()

  return (
    <section id={id} className={`relative scroll-mt-16 py-24 ${className}`}>
      <div ref={ref} className="reveal mx-auto max-w-6xl px-6">
        {title && (
          <div className="mb-14 max-w-2xl">
            {eyebrow && (
              <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-brand-400">
                <span className="h-px w-8 bg-brand-400" />
                {eyebrow}
              </p>
            )}
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">{title}</h2>
            {subtitle && <p className="mt-4 text-lg text-slate-400">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}