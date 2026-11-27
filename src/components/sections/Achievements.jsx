import { motion } from 'framer-motion'
import { Award, BadgeCheck, Medal, Trophy } from 'lucide-react'
import { achievements } from '../../data/achievements'
import { Section, Tilt } from '../ui/Primitives'

const icons = { trophy: Trophy, medal: Medal, cert: BadgeCheck }

export default function Achievements() {
  const featured = achievements.find((a) => a.featured)
  const rest = achievements.filter((a) => !a.featured)
  const FeaturedIcon = featured ? icons[featured.icon] ?? Award : Award

  return (
    <Section id="achievements" index="05" eyebrow="Achievements" title={<>Awards & <span className="text-gradient">certifications</span>.</>}>
      <div className="grid gap-5 lg:grid-cols-12">
        {featured && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <Tilt className="h-full rounded-3xl" max={7}>
              <div className="edge relative h-full overflow-hidden rounded-3xl border border-violet-soft/20 bg-gradient-to-br from-electric/30 via-ink-2 to-azure/20 p-8 sm:p-10">
                {/* trophy halo */}
                <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-violet/40 blur-[90px]" aria-hidden />
                <div className="pointer-events-none absolute right-8 bottom-8 h-40 w-40 rounded-full border border-white/5" aria-hidden />
                <div className="pointer-events-none absolute right-14 bottom-14 h-28 w-28 rounded-full border border-white/10" aria-hidden />

                <div className="relative">
                  <span className="label text-violet-200!">{featured.type} · Grand Winner</span>
                  <motion.div
                    animate={{ rotateY: [0, 360] }}
                    transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                    className="mt-8 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br from-amber-200 via-amber-400 to-orange-500 text-ink shadow-[0_20px_50px_-10px_rgb(251_191_36/0.6)]"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <FeaturedIcon size={36} strokeWidth={2.2} />
                  </motion.div>
                  <h3 className="mt-8 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{featured.title}</h3>
                  <p className="mt-3 text-lg text-white/85">{featured.detail}</p>
                  {featured.note && (
                    <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-1.5 font-mono text-xs text-amber-200">
                      {featured.note}
                    </p>
                  )}
                </div>
              </div>
            </Tilt>
          </motion.div>
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {rest.map((a, i) => {
            const Icon = icons[a.icon] ?? Award
            const competition = a.icon !== 'cert'
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <Tilt className="glass edge h-full rounded-3xl p-6" max={8}>
                  <div className="flex items-center justify-between">
                    <span className={`grid h-11 w-11 place-items-center rounded-xl ${competition ? 'bg-gradient-to-br from-fuchsia-500/40 to-violet/30 text-fuchsia-200' : 'bg-gradient-to-br from-electric/40 to-azure/30 text-violet-soft'}`}>
                      <Icon size={20} />
                    </span>
                    <span className="label text-[10px]!">{a.type}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg leading-snug font-semibold tracking-tight">{a.title}</h3>
                  <p className="mt-1.5 text-sm text-fog">{a.detail}</p>
                </Tilt>
              </motion.div>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
