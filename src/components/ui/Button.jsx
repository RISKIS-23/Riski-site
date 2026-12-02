const variants = {
  primary:
    'bg-brand-500 text-white shadow-lg shadow-brand-500/25 hover:bg-brand-400',
  ghost:
    'border border-white/20 text-white hover:bg-white/10',
  outline:
    'border border-slate-300 text-slate-700 hover:bg-slate-50',
}

export default function Button({ href, variant = 'primary', children, ...props }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${variants[variant]}`}
      {...props}
    >
      {children}
    </a>
  )
}