import { useState, useEffect } from 'react'
import { Download, ArrowRight, MapPin, X } from 'lucide-react'
import Button from '../ui/Button'
import { profile } from '../../data/profile'

const chips = [
  { label: 'React', pos: 'left-0 top-10', anim: 'animate-float', dot: 'bg-cyan-400' },
  { label: 'Node.js', pos: 'right-0 top-24', anim: 'animate-float-delay', dot: 'bg-emerald-400' },
  { label: 'Tailwind', pos: 'left-2 bottom-24', anim: 'animate-float-delay', dot: 'bg-sky-400' },
  { label: 'Git', pos: 'right-4 bottom-10', anim: 'animate-float', dot: 'bg-orange-400' },
]

export default function Hero() {
  const [zoom, setZoom] = useState(false)

  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => e.key === 'Escape' && setZoom(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [zoom])

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Grid halus */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-brand-600/30 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-5 md:py-28">
        {/* ===== FOTO POP-OUT ===== */}
        <div className="flex justify-center md:order-2 md:col-span-2 md:justify-end">
          <div className="relative h-[22rem] w-[20rem] md:h-[28rem] md:w-[26rem]">
            {/* Cahaya di belakang */}
            <div
              aria-hidden
              className="absolute bottom-6 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/30 blur-3xl md:h-96 md:w-96"
            />

            {/* Lingkaran gradien */}
            <div
              aria-hidden
              className="absolute bottom-0 left-1/2 aspect-square w-[17rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand-500 via-brand-600 to-cyan-400 shadow-2xl shadow-brand-600/40 md:w-[22rem]"
            />

            {/* Cincin putus-putus berputar */}
            <div
              aria-hidden
              className="animate-spin-slow absolute bottom-[-1.25rem] left-1/2 aspect-square w-[19.5rem] -translate-x-1/2 rounded-full border-2 border-dashed border-white/25 md:w-[25rem]"
            />

            {/* Titik-titik dekorasi */}
            <div
              aria-hidden
              className="absolute right-0 top-4 h-24 w-24 opacity-40"
              style={{
                backgroundImage: 'radial-gradient(#60a5fa 1.5px, transparent 1.5px)',
                backgroundSize: '12px 12px',
              }}
            />

            {/* Chip teknologi melayang */}
            {chips.map((c) => (
              <div
                key={c.label}
                className={`${c.anim} absolute ${c.pos} z-20 flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2 text-xs font-medium shadow-xl backdrop-blur`}
              >
                <span className={`h-2 w-2 rounded-full ${c.dot}`} />
                {c.label}
              </div>
            ))}

            {/* Foto (kepala keluar dari lingkaran) */}
            <button
              type="button"
              onClick={() => setZoom(true)}
              aria-label="Perbesar foto"
              className="group absolute bottom-0 left-1/2 z-10 h-full -translate-x-1/2 cursor-zoom-in transition-transform duration-300 hover:scale-[1.02] focus:outline-none"
            >
              <img
                src={profile.photo}
                alt={`Foto ${profile.name}`}
                className="h-full w-auto object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
                style={{
                  maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                }}
              />
            </button>

            {/* Badge status */}
            <div className="absolute -bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-xl border border-white/10 bg-slate-900/90 px-4 py-2.5 text-xs font-medium shadow-xl backdrop-blur">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              {profile.available}
            </div>
          </div>
        </div>

        {/* ===== TEKS ===== */}
        <div className="md:order-1 md:col-span-3">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-300">
            <MapPin size={13} /> {profile.location}
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            Halo, saya{' '}
            <span className="bg-gradient-to-r from-brand-400 to-cyan-300 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="mt-3 text-xl font-medium text-slate-300">{profile.role}</p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="#projects">
              Lihat Proyek <ArrowRight size={16} />
            </Button>
            <Button href={profile.cv} variant="ghost" download>
              <Download size={16} /> Unduh CV
            </Button>
          </div>
        </div>
      </div>

      {/* Statistik */}
      <div className="relative border-t border-white/10 bg-white/[0.03]">
        <dl className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-8">
          {profile.stats.map((s) => (
            <div key={s.label}>
              <dt className="text-3xl font-bold text-white md:text-4xl">{s.value}</dt>
              <dd className="mt-1 text-xs text-slate-400 md:text-sm">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ===== POP UP FOTO ===== */}
      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${profile.name}`}
          onClick={() => setZoom(false)}
          className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoom(false)}
            aria-label="Tutup"
            className="absolute right-5 top-5 z-10 rounded-full bg-white/10 p-2.5 text-white transition-colors hover:bg-white/20"
          >
            <X size={22} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-pop-in relative flex max-h-[85vh] items-end justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-cyan-400 px-10 pt-10 shadow-2xl ring-1 ring-white/20"
          >
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />
            <img
              src={profile.photo}
              alt={`Foto ${profile.name}`}
              className="relative max-h-[75vh] w-auto max-w-full object-contain object-bottom drop-shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  )
}