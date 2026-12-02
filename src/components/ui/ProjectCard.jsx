import { ExternalLink, Code, ArrowUpRight } from 'lucide-react'

const gradients = [
  'from-blue-600 to-cyan-500',
  'from-indigo-600 to-blue-500',
  'from-slate-700 to-blue-700',
  'from-sky-600 to-indigo-600',
  'from-blue-700 to-teal-500',
  'from-violet-600 to-blue-500',
]

export default function ProjectCard({ index = 0, title, image, description, stack, demo, repo }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-brand-400/50 hover:bg-white/[0.06] hover:shadow-2xl hover:shadow-brand-600/10">
      {image ? (
        <div className="relative h-48 overflow-hidden bg-slate-900">
          <img
            src={image}
            alt={`Tampilan ${title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
          <ArrowUpRight
            className="absolute right-4 top-4 rounded-full bg-white/90 p-1.5 text-slate-900"
            size={30}
          />
        </div>
      ) : (
        <div
          className={`relative flex h-48 items-end bg-gradient-to-br p-5 ${
            gradients[index % gradients.length]
          }`}
        >
          <div
            aria-hidden
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <span className="relative text-5xl font-black tracking-tighter text-white/90">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li
              key={s}
              className="rounded-full border border-brand-400/20 bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-300"
            >
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-5 border-t border-white/10 pt-4 text-sm font-medium">
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-brand-400 hover:text-brand-300">
              <ExternalLink size={15} /> Demo
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-slate-400 hover:text-white">
              <Code size={15} /> Source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}