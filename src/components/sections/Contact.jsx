import { Mail, ArrowUpRight } from 'lucide-react'
import Section from '../ui/Section'
import { profile } from '../../data/profile'

const inputClass =
  'w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30'

export default function Contact() {
  return (
        <Section
      id="contact"
      eyebrow="Kontak"
      title="Mari bekerja sama"
      subtitle="Terbuka untuk peluang magang, proyek, dan kolaborasi."
      className="bg-gradient-to-b from-slate-950 to-brand-900/30"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-5 text-white transition-colors hover:bg-white/10"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-500">
              <Mail size={20} />
            </span>
            <span>
              <span className="block text-xs text-slate-400">Email</span>
              {profile.email}
            </span>
          </a>

          {[
            { label: 'LinkedIn', href: profile.linkedin },
            { label: 'GitHub', href: profile.github },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-5 text-white transition-colors hover:bg-white/10"
            >
              {s.label}
              <ArrowUpRight size={18} className="text-slate-400" />
            </a>
          ))}
        </div>

        <form action="https://formspree.io/f/XXXX" method="POST" className="space-y-4">
          <input type="text" name="name" placeholder="Nama" required className={inputClass} />
          <input type="email" name="email" placeholder="Email" required className={inputClass} />
          <textarea name="message" rows="5" placeholder="Pesan" required className={inputClass} />
          <button
            type="submit"
            className="rounded-lg bg-brand-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition-colors hover:bg-brand-400"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </Section>
  )
}