import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowUpRight, Check, Copy, Info, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../../data/profile'
import { Section, SocialButtons } from '../ui/Primitives'
import { GithubIcon } from '../ui/BrandIcons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 20) e.message = 'Message should be at least 20 characters.'
  return e
}

function Field({ id, label, error, as = 'input', ...props }) {
  const Tag = as
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] tracking-[0.18em] text-white/60 uppercase">{label}</label>
      <Tag
        id={id}
        name={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`w-full rounded-xl border bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-white/30 transition-colors outline-none focus:bg-white/[0.06] ${
          error ? 'border-rose-400/60 focus:border-rose-400' : 'border-white/10 focus:border-violet-soft/70'
        } ${as === 'textarea' ? 'min-h-[150px] resize-y' : ''}`}
        {...props}
      />
      <AnimatePresence>
        {error && (
          <motion.p id={`${id}-err`} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300">
            <AlertCircle size={12} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState('') // '', 'opened'
  const [copied, setCopied] = useState(false)

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value }
    setValues(next)
    if (touched) setErrors(validate(next))
  }

  // No backend is connected: the form composes the message in the visitor's
  // own email app (mailto). Swap this for Formspree/EmailJS/your API to send directly.
  const onSubmit = (e) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus()
      return
    }
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch { /* clipboard unavailable */ }
  }

  return (
    <Section id="contact" index="06" eyebrow="Contact" title={<>Let's build something <span className="text-gradient">remarkable</span>.</>} intro="Open to software engineering roles, freelance projects and collaborations. The fastest way to reach me is email.">
      {/* animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <motion.div
          animate={{ x: [0, 60, -40, 0], y: [0, -40, 30, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 left-[10%] h-80 w-80 rounded-full bg-violet/25 blur-[110px]"
        />
        <motion.div
          animate={{ x: [0, -50, 30, 0], y: [0, 30, -30, 0] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[8%] bottom-10 h-72 w-72 rounded-full bg-azure/20 blur-[110px]"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* direct channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass edge rounded-3xl p-6">
            <p className="label">Email</p>
            <div className="mt-2 flex items-center justify-between gap-3">
              <a href={`mailto:${profile.email}`} className="truncate font-display text-lg font-medium hover:text-violet-soft sm:text-xl">{profile.email}</a>
              <button type="button" onClick={copyEmail} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition-colors hover:text-white" aria-label="Copy email address">
                {copied ? <Check size={16} className="text-emerald-300" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {[
            { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
            { icon: GithubIcon, label: 'GitHub', value: `github.com/${profile.githubHandle}`, href: profile.github, ext: true },
            { icon: MapPin, label: 'Location', value: profile.location },
          ].map(({ icon: Icon, label, value, href, ext }) => {
            const inner = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-electric/40 to-azure/30 text-violet-soft"><Icon size={18} /></span>
                <span className="min-w-0 flex-1">
                  <span className="label block text-[10px]!">{label}</span>
                  <span className="block truncate text-white/90">{value}</span>
                </span>
                {href && <ArrowUpRight size={16} className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />}
              </>
            )
            return href ? (
              <a key={label} href={href} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})} className="glass group flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-violet-soft/40">{inner}</a>
            ) : (
              <div key={label} className="glass flex items-center gap-4 rounded-2xl p-4">{inner}</div>
            )
          })}

          <div className="flex items-center justify-between rounded-2xl border border-white/5 px-4 py-3">
            <span className="text-sm text-fog">Find me on</span>
            <SocialButtons size="sm" />
          </div>
        </div>

        {/* form */}
        <form noValidate onSubmit={onSubmit} className="glass edge space-y-5 rounded-3xl p-6 sm:p-8 lg:col-span-7" aria-label="Contact form">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="name" label="Name" placeholder="Your name" autoComplete="name" value={values.name} onChange={onChange} error={errors.name} />
            <Field id="email" label="Email" type="email" placeholder="you@company.com" autoComplete="email" value={values.email} onChange={onChange} error={errors.email} />
          </div>
          <Field id="subject" label="Subject" placeholder="Role, project or collaboration" value={values.subject} onChange={onChange} error={errors.subject} />
          <Field id="message" as="textarea" label="Message" placeholder="Tell me a little about what you have in mind…" value={values.message} onChange={onChange} error={errors.message} />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-xs leading-relaxed text-white/50 sm:max-w-xs">
              <Info size={14} className="mt-0.5 shrink-0" />
              This form opens your email app with your message pre-filled — nothing is sent until you press send there.
            </p>
            <button type="submit" className="btn btn-primary group shrink-0">
              <Mail size={16} /> Compose email
              <Send size={14} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <AnimatePresence>
            {status === 'opened' && (
              <motion.p role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-3 text-sm text-emerald-100/90">
                Your email app should now be open with the message ready. If nothing happened, email me directly at{' '}
                <a className="underline" href={`mailto:${profile.email}`}>{profile.email}</a>.
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>
    </Section>
  )
}
