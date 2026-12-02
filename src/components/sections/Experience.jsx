import Section from '../ui/Section'
import { experience } from '../../data/experience'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Pengalaman"
      title="Perjalanan saya"
      subtitle="Magang, organisasi, dan pengalaman kerja."
      className="bg-slate-900/60"
    >
      <ol className="relative space-y-6 border-l border-white/10 pl-8">
        {experience.map((e) => (
          <li key={e.role + e.org} className="relative">
            <span className="absolute -left-[39px] top-7 h-3.5 w-3.5 rounded-full bg-brand-500 ring-4 ring-slate-900 shadow-[0_0_12px_rgba(59,130,246,0.8)]" />
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/40">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">{e.role}</h3>
                  <p className="text-brand-400">{e.org}</p>
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                  {e.period}
                </span>
              </div>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-400 marker:text-brand-500">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}