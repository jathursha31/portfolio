import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, Check } from 'lucide-react'
import { experience } from '../../data/experience'
import { Section, Tilt } from '../ui/Primitives'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <Section id="experience" index="02" eyebrow="Experience" title={<>Where I've been <span className="text-gradient">building</span>.</>}>
      <div ref={ref} className="relative">
        {/* timeline rail */}
        <div className="absolute top-0 bottom-0 left-[15px] w-px bg-white/10 md:left-1/2" aria-hidden />
        <motion.div
          style={{ scaleY: fill }}
          className="absolute top-0 bottom-0 left-[15px] w-px origin-top bg-gradient-to-b from-violet-soft via-indigo-400 to-azure shadow-[0_0_12px_rgb(139_92_246/0.8)] md:left-1/2"
          aria-hidden
        />

        <ol className="space-y-12 md:space-y-20">
          {experience.map((job, i) => {
            const right = i % 2 === 1
            return (
              <li key={job.company + job.role} className="relative grid md:grid-cols-2 md:gap-16">
                {/* node */}
                <span className="absolute top-7 left-[15px] z-10 -translate-x-1/2 md:left-1/2" aria-hidden>
                  <span className="relative grid h-8 w-8 place-items-center rounded-full border border-violet-soft/50 bg-ink">
                    <span className={`h-2.5 w-2.5 rounded-full ${job.current ? 'bg-emerald-400' : 'bg-violet-soft'}`} />
                    {job.current && <span className="absolute inset-0 animate-ping rounded-full border border-emerald-400/40" />}
                  </span>
                </span>

                {/* date (opposite side on desktop) */}
                <div className={`hidden md:flex md:items-start md:pt-7 ${right ? 'md:order-2 md:justify-start' : 'md:justify-end'}`}>
                  <motion.span
                    initial={{ opacity: 0, x: right ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7 }}
                    className="font-mono text-sm text-fog"
                  >
                    {job.period}
                  </motion.span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className={`pl-12 md:pl-0 ${right ? 'md:order-1' : ''}`}
                >
                  <Tilt className="glass edge rounded-3xl p-6 sm:p-8" max={5}>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-electric/40 to-azure/30 text-violet-soft">
                        <Briefcase size={19} />
                      </span>
                      {job.current ? (
                        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] text-emerald-300">Current</span>
                      ) : (
                        <span className="chip">Previous</span>
                      )}
                    </div>
                    <p className="mt-5 font-mono text-xs text-fog md:hidden">{job.period}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight md:mt-5">{job.role}</h3>
                    <p className="text-gradient font-medium">{job.company}</p>
                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {job.points.map((p) => (
                        <li key={p} className="flex gap-2.5 text-sm leading-snug text-white/80">
                          <Check size={15} className="mt-0.5 shrink-0 text-violet-soft" /> {p}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex flex-wrap gap-2 border-t border-white/5 pt-5">
                      {job.tags.map((t) => <span key={t} className="chip">{t}</span>)}
                    </div>
                  </Tilt>
                </motion.div>
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}
