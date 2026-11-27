import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons'
import { navLinks } from './Navbar'

export default function Footer() {
  const links = [
    { label: 'GitHub', href: profile.github, icon: GithubIcon, ext: true },
    { label: 'LinkedIn', href: profile.linkedin, icon: LinkedinIcon, ext: true },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ]
  return (
    <footer className="relative mt-10 border-t border-white/5 bg-ink/70 backdrop-blur">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-soft/60 to-transparent" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-fog">{profile.title}</p>
          <p className="mt-4 font-mono text-xs text-white/40">{profile.location}</p>
        </div>

        <nav aria-label="Footer">
          <p className="label mb-4">Navigate</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} className="text-white/70 hover:text-white">{l.label}</a></li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="label mb-4">Connect</p>
          <ul className="space-y-2.5 text-sm">
            {links.map(({ label, href, icon: Icon, ext }) => (
              <li key={label}>
                {href ? (
                  <a href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})} className="inline-flex items-center gap-2.5 text-white/70 hover:text-white">
                    <Icon size={16} /> {label === 'Email' ? profile.email : label}
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5 text-white/35" title="Link coming soon">
                    <Icon size={16} /> {label} <span className="font-mono text-[10px]">(soon)</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/5 px-5 py-6 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-white/40">© {new Date().getFullYear()} {profile.name}. Built with React, Three.js & Tailwind CSS.</p>
        <a href="#home" className="inline-flex items-center gap-2 font-mono text-xs text-white/60 hover:text-white">
          Back to top <ArrowUp size={13} />
        </a>
      </div>
    </footer>
  )
}
