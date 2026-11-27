import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, MapPin } from 'lucide-react'
import { profile } from '../../data/profile'
import { SocialButtons } from '../ui/Primitives'

function useTypewriter(words, { type = 70, erase = 35, hold = 1600 } = {}) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const word = words[i % words.length]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold)
    else if (deleting && text === '') { setDeleting(false); setI((v) => v + 1) }
    else t = setTimeout(() => setText(word.slice(0, text.length + (deleting ? -1 : 1))), deleting ? erase : type)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, type, erase, hold])
  return text
}

export function Avatar({ size = 'h-16 w-16', text = 'text-lg' }) {
  return (
    <span className={`relative inline-grid ${size} shrink-0 place-items-center rounded-full p-[2px]`} style={{ background: 'conic-gradient(from 180deg, #8b5cf6, #3b82f6, #c084fc, #8b5cf6)' }}>
      {profile.photo ? (
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="h-full w-full rounded-full object-cover" />
      ) : (
        // Placeholder monogram — set profile.photo in src/data/profile.js
        <span className={`grid h-full w-full place-items-center rounded-full bg-ink-2 font-display ${text} font-semibold`} title="Profile photo placeholder">
          <span className="text-gradient">{profile.initials}</span>
        </span>
      )}
    </span>
  )
}

const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const role = useTypewriter(profile.roles)
  const [cvMsg, setCvMsg] = useState('')

  const downloadCv = async (e) => {
    e.preventDefault()
    try {
      const res = await fetch(profile.cvUrl, { method: 'HEAD' })
      const type = res.headers.get('content-type') || ''
      if (!res.ok || type.includes('text/html')) throw new Error('missing')
      const a = document.createElement('a')
      a.href = profile.cvUrl
      a.download = profile.cvFileName
      document.body.appendChild(a)
      a.click()
      a.remove()
    } catch {
      setCvMsg(`The CV file isn't available right now — email ${profile.email} for a copy.`)
      setTimeout(() => setCvMsg(''), 5000)
    }
  }

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet/20 blur-[120px]" aria-hidden />

      {/* HUD corner labels */}
      <div className="pointer-events-none absolute inset-x-0 top-24 mx-auto hidden max-w-7xl justify-between px-8 lg:[@media(min-height:860px)]:flex" aria-hidden>
        <span className="label">[00] / Portfolio — {new Date().getFullYear()}</span>
        <span className="label flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" /> Open to opportunities
        </span>
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-5 pt-[42vh] pb-20 sm:px-8 md:pt-32 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-7">
          {/* identity card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease }}
            className="glass edge mb-8 inline-flex items-center gap-4 rounded-2xl py-3 pr-5 pl-3"
          >
            <Avatar />
            <div>
              <h1 className="font-display text-lg leading-tight font-semibold tracking-tight sm:text-xl">{profile.name}</h1>
              <p className="text-sm text-fog">{profile.title}</p>
              <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-white/50">
                <MapPin size={11} /> {profile.location}
              </p>
            </div>
          </motion.div>

          <h2 className="font-display text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            {profile.headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? 'text-gradient' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-6 flex h-7 items-center gap-2 font-mono text-sm text-white/80 sm:text-base"
            aria-live="polite"
          >
            <span className="text-violet-soft">~/role $</span>
            <span>{role}</span>
            <span className="inline-block h-5 w-[2px] animate-blink bg-violet-soft" aria-hidden />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.8, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="btn btn-primary group">
              Explore My Work
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={profile.cvUrl} onClick={downloadCv} className="btn btn-ghost">
              <Download size={16} /> Download CV
            </a>
            <SocialButtons className="sm:ml-2" />
          </motion.div>

          <AnimatePresence>
            {cvMsg && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 max-w-md rounded-xl border border-amber-300/20 bg-amber-300/5 px-4 py-2.5 text-sm text-amber-100/90"
              >
                {cvMsg}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/50 transition-colors hover:text-white md:flex"
        aria-label="Scroll to About section"
      >
        <span className="label text-[10px]!">Scroll</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15">
          <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ArrowDown size={15} />
          </motion.span>
        </span>
      </a>
    </section>
  )
}
