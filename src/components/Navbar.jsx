import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { site } from '../data/site'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'What I Can Do' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activePage = 'home', onPageChange }) {
  const [open, setOpen] = useState(false)

  function goToPage(pageId) {
    if (typeof onPageChange === 'function') onPageChange(pageId)
    setOpen(false)
  }

  return (
    <div className="sticky top-4 z-30">
      <div className="relative overflow-hidden rounded-3xl border border-slate-700/60 bg-slate-950/55 shadow-2xl shadow-black/30 backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.22),transparent_42%),radial-gradient(circle_at_top_left,rgba(59,130,246,0.16),transparent_40%)]" />

        <div className="relative flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => goToPage('home')}
            className="group text-left"
            aria-label="Go to Home"
          >
            {/* <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cyan-200/90">
              Portfolio
            </p> */}
            <p className="text-sm font-semibold text-slate-50 transition group-hover:text-cyan-100">
              {site.name}
            </p>
          </button>

          <nav className="hidden items-center gap-1 rounded-2xl border border-slate-700/50 bg-slate-900/40 p-1 md:flex">
            {links.map((l) => {
              const isActive = activePage === l.id
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => goToPage(l.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-300 to-sky-300 text-slate-950 shadow'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-cyan-100'
                  }`}
                >
                  {l.label}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 lg:flex">
              {site.socials
                .filter((s) => s.href && s.href !== '#')
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className="inline-flex items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/60 p-2 text-slate-200 transition hover:border-primary-400/70 hover:text-primary-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
                  >
                    <s.Icon size={16} />
                  </a>
                ))}
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/70 p-2 text-slate-200 transition hover:border-cyan-400/70 hover:text-cyan-100 md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="relative border-t border-slate-700/70 p-3 md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {links.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => goToPage(l.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                    activePage === l.id
                      ? 'border-cyan-400/70 bg-cyan-500/10 text-cyan-100'
                      : 'border-slate-800/80 bg-slate-900/50 text-slate-200 hover:border-cyan-400/60'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {site.socials
                .filter((s) => s.href && s.href !== '#')
                .map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-primary-400/70"
                  >
                    <s.Icon size={14} />
                    {s.label}
                  </a>
                ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}

