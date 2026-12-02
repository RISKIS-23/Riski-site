import Section from '../ui/Section'
import { experience } from '../../data/experience'

export default function Experience() {
  return (
    <Section id="experience" title="Pengalaman" subtitle="Magang, organisasi, dan pengalaman kerja.">
      <ol className="space-y-8 border-l-2 border-slate-200 pl-6">
        {experience.map((e) => (
          <li key={e.role} className="relative">
            <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-brand-600" />
            <h3 className="font-semibold text-slate-900">
              {e.role} · <span className="font-normal text-slate-600">{e.org}</span>
            </h3>
            <p className="text-sm text-slate-500">{e.period}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
