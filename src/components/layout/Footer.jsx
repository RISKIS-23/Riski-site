import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-8">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}. Dibuat dengan React & Tailwind CSS.
      </div>
    </footer>
  )
}