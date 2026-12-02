import { GraduationCap } from 'lucide-react'
import Section from '../ui/Section'
import { profile } from '../../data/profile'

export default function About() {
  const { about, education } = profile

  return (
    <Section id="about" eyebrow="Tentang" title="Mengenal saya lebih dekat">
      <div className="grid gap-10 md:grid-cols-3">
        <div className="space-y-5 text-lg leading-relaxed text-slate-300 md:col-span-2">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyan-400 text-white shadow-lg shadow-brand-500/30">
            <GraduationCap size={24} />
          </div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">Pendidikan</h3>
          <p className="mt-2 font-semibold text-white">{education.school}</p>
          <p className="text-sm text-slate-400">{education.major}</p>
          <div className="mt-5 flex justify-between border-t border-white/10 pt-4 text-sm text-slate-500">
            <span>{education.year}</span>
            <span>IPK {education.gpa}</span>
          </div>
        </div>
      </div>
    </Section>
  )
}