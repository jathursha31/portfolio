import { Suspense, lazy, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { Section, Tilt } from '../ui/Primitives'

const SkillsScene = lazy(() => import('../three/SkillsScene'))

export default function Skills() {
  const [active, setActive] = useState(skillGroups[0].id)
  const stage = useRef(null)
  // Mount the WebGL scene the first time it nears the viewport, then
  // pause its render loop whenever it is off-screen (cheaper than remounting).
  const near = useInView(stage, { margin: '200px 0px' })
  const seen = useInView(stage, { margin: '200px 0px', once: true })
  const current = skillGroups.find((g) => g.id === active)

  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technical skills"
      title={<>A stack built for the <span className="text-gradient">whole product</span>.</>}
      intro="Select a group — the constellation highlights it. Drag your cursor over the cards to tilt them."
    >
      <div className="grid gap-8 lg:grid-cols-12">
        {/* 3D constellation */}
        <div className="lg:col-span-5">
          <div ref={stage} className="glass edge relative h-[340px] overflow-hidden rounded-3xl sm:h-[420px] lg:sticky lg:top-28 lg:h-[520px]">
            <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
            {seen && (
              <Suspense fallback={null}>
                <SkillsScene groups={skillGroups} active={active} onSelect={setActive} running={near} />
              </Suspense>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <div>
                <p className="label">Focused group</p>
                <p className="font-display text-2xl font-semibold" style={{ color: current.color }}>{current.label}</p>
              </div>
              <p className="font-mono text-xs text-white/50">{current.items.length} skills</p>
            </div>
          </div>
        </div>

        {/* cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {skillGroups.map((g, i) => {
            const on = g.id === active
            return (
              <motion.div
                key={g.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className={i === skillGroups.length - 1 ? 'sm:col-span-2' : ''}
              >
                <Tilt className="h-full rounded-3xl" max={9}>
                  <button
                    type="button"
                    onClick={() => setActive(g.id)}
                    onMouseEnter={() => setActive(g.id)}
                    onFocus={() => setActive(g.id)}
                    aria-pressed={on}
                    className={`glass relative flex h-full w-full flex-col rounded-3xl p-6 text-left transition-colors duration-300 ${on ? 'border-white/20' : ''}`}
                    style={on ? { boxShadow: `0 0 0 1px ${g.color}55, 0 20px 60px -25px ${g.color}` } : undefined}
                  >
                    <div className="flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
                      <span className="font-mono text-xs tracking-widest" style={{ color: g.color }}>{g.code}</span>
                      <span className="h-2 w-2 rounded-full transition-transform duration-300" style={{ background: g.color, transform: on ? 'scale(1.6)' : 'scale(1)', boxShadow: on ? `0 0 14px ${g.color}` : 'none' }} />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-semibold tracking-tight" style={{ transform: 'translateZ(40px)' }}>{g.label}</h3>
                    <ul className="mt-4 flex flex-wrap gap-2" style={{ transform: 'translateZ(24px)' }}>
                      {g.items.map((s) => (
                        <li
                          key={s}
                          className="rounded-lg border px-2.5 py-1.5 text-[13px] text-white/85 transition-colors"
                          style={{ borderColor: on ? `${g.color}40` : 'rgb(255 255 255 / 0.08)', background: on ? `${g.color}14` : 'rgb(255 255 255 / 0.03)' }}
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </button>
                </Tilt>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
