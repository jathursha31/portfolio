import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { profile } from '../../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] } }),
}

/** Section wrapper with consistent spacing + index label. */
export function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  return (
    <section id={id} className={`relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 md:py-32 ${className}`}>
      <motion.header
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="mb-12 md:mb-16"
      >
        <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
          <span className="font-mono text-xs text-violet-soft">[{index}]</span>
          <span className="h-px w-10 bg-gradient-to-r from-violet-soft to-transparent" />
          <span className="label">{eyebrow}</span>
        </motion.div>
        <motion.h2 variants={fadeUp} custom={1} className="max-w-3xl font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl md:text-5xl">
          {title}
        </motion.h2>
        {intro && (
          <motion.p variants={fadeUp} custom={2} className="mt-4 max-w-2xl text-base leading-relaxed text-fog md:text-lg">
            {intro}
          </motion.p>
        )}
      </motion.header>
      {children}
    </section>
  )
}

/** Pointer-driven 3D tilt. Disabled on touch automatically (no hover). */
export function Tilt({ children, className = '', max = 8, glare = true, style }) {
  const ref = useRef(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [max, -max]), { stiffness: 180, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-max, max]), { stiffness: 180, damping: 18 })
  const gx = useTransform(mx, (v) => `${v * 100}%`)
  const gy = useTransform(my, (v) => `${v * 100}%`)
  const glareBg = useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgb(167 139 250 / 0.14), transparent 45%)`)

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => { mx.set(0.5); my.set(0.5) }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: 'preserve-3d', ...style }}
      className={`group/tilt relative ${className}`}
    >
      {children}
      {glare && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
          style={{ background: glareBg }}
        />
      )}
    </motion.div>
  )
}

export function SocialButtons({ size = 'md', className = '' }) {
  const s = size === 'sm' ? 'h-10 w-10' : 'h-11 w-11'
  const base = `inline-flex ${s} items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition-all duration-300`
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className={`${base} hover:-translate-y-0.5 hover:border-violet-soft/50 hover:text-white`}>
        <GithubIcon />
      </a>
      {profile.linkedin ? (
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className={`${base} hover:-translate-y-0.5 hover:border-violet-soft/50 hover:text-white`}>
          <LinkedinIcon />
        </a>
      ) : (
        <span role="img" aria-label="LinkedIn profile link coming soon" title="LinkedIn link coming soon" className={`${base} cursor-not-allowed opacity-40`}>
          <LinkedinIcon />
        </span>
      )}
    </div>
  )
}
