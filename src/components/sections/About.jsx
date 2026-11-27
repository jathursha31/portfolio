import { motion } from 'framer-motion'
import { GraduationCap, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { profile } from '../../data/profile'
import { Section, Tilt, fadeUp } from '../ui/Primitives'
import { Avatar } from './Hero'

const focus = ['Full-stack web applications', 'REST APIs', 'Admin dashboards', 'Intuitive user experiences', 'AI & Machine Learning']

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="About me" title={<>Turning ideas into <span className="text-gradient">scalable, shipped</span> software.</>}>
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="glass edge rounded-3xl p-7 sm:p-10 lg:col-span-7"
        >
          <p className="text-lg leading-relaxed text-white/85 sm:text-xl sm:leading-relaxed">{profile.about}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {focus.map((f) => (
              <span key={f} className="chip text-xs!">
                <Sparkles size={11} className="mr-1.5 text-violet-soft" /> {f}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid gap-6 lg:col-span-5">
          <motion.div variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
            <Tilt className="glass edge h-full rounded-3xl p-7" max={6}>
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric/40 to-azure/30 text-violet-soft">
                  <GraduationCap size={22} />
                </span>
                <span className="label">Education</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{profile.education.degree}</h3>
              <p className="mt-1 text-fog">{profile.education.school}</p>
              <p className="mt-4 inline-flex rounded-full border border-violet-soft/30 bg-violet/10 px-3 py-1 font-mono text-xs text-violet-soft">
                {profile.education.period}
              </p>
            </Tilt>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
            className="glass edge flex items-center gap-5 rounded-3xl p-6"
          >
            <Avatar size="h-20 w-20" text="text-2xl" />
            <ul className="min-w-0 space-y-1.5 text-sm">
              <li className="flex items-center gap-2 text-white/80"><MapPin size={14} className="shrink-0 text-violet-soft" /> {profile.location}</li>
              <li className="min-w-0">
                <a href={`mailto:${profile.email}`} className="flex items-center gap-2 truncate text-white/80 hover:text-white"><Mail size={14} className="shrink-0 text-violet-soft" /> {profile.email}</a>
              </li>
              <li>
                <a href={profile.phoneHref} className="flex items-center gap-2 text-white/80 hover:text-white"><Phone size={14} className="shrink-0 text-violet-soft" /> {profile.phone}</a>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
