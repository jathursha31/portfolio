import { motion } from 'framer-motion'
import { ArrowUpRight, Lock } from 'lucide-react'
import { projects } from '../../data/projects'
import { profile } from '../../data/profile'
import { Section, Tilt } from '../ui/Primitives'
import { GithubIcon } from '../ui/BrandIcons'
import ProjectCover from '../ui/ProjectCover'

function ProjectCard({ p, i }) {
  const flip = i % 2 === 1
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12"
      aria-labelledby={`proj-${p.id}`}
    >
      {/* cover with 3D hover */}
      <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <Tilt className="rounded-3xl" max={7}>
          <div className="edge relative overflow-hidden rounded-3xl border border-white/10 shadow-[0_40px_80px_-40px_rgb(124_58_237/0.6)]">
            <div className="aspect-[4/3] transition-transform duration-700 group-hover/tilt:scale-[1.03]">
              <ProjectCover project={p} />
            </div>
            <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono text-[11px] text-white/80 backdrop-blur">
              {p.index} / {String(projects.length).padStart(2, '0')}
            </span>
            {p.live && (
              <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-black/50 px-3 py-1 font-mono text-[11px] text-emerald-300 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-emerald-400" /> Live
              </span>
            )}
          </div>
        </Tilt>
      </div>

      {/* details */}
      <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <p className="label">{p.kind}</p>
        <h3 id={`proj-${p.id}`} className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
        <p className="mt-4 leading-relaxed text-white/75">{p.description}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="rounded-lg border border-violet-soft/20 bg-violet/10 px-2.5 py-1 font-mono text-xs text-violet-100/90">{t}</li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.github ? (
            <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label={`${p.title} source code on GitHub`}>
              <GithubIcon size={16} /> GitHub
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-3 text-sm text-white/50">
              <Lock size={14} /> Source not public
            </span>
          )}
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary group" aria-label={`${p.title} live demo`}>
              Live Demo <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title={<>Selected work, <span className="text-gradient">shipped end-to-end</span>.</>}
      intro="From real-time collaboration tools to emergency healthcare platforms — with source on GitHub where public."
    >
      <div className="space-y-20 md:space-y-28">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
      </div>
      <div className="mt-20 flex justify-center">
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost group">
          <GithubIcon size={16} /> More on GitHub
          <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </Section>
  )
}
