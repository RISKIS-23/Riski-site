import Section from '../ui/Section'
import { skills } from '../../data/skills'

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Keahlian"
      title="Teknologi yang saya gunakan"
      className="bg-slate-900/60"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {skills.map(({ group, items }) => (
          <div
            key={group}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-brand-400/40"
          >
            <h3 className="text-lg font-semibold text-white">{group}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {items.map((i) => (
                <li
                  key={i}
                  className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-brand-400/50 hover:text-brand-300"
                >
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}