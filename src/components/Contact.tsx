import { useState } from 'react'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'
import { IG_ACCOUNT } from '../lib/socials'

type Props = {
  email?: string
  phone?: string
}

type FieldProps = {
  id: string
  label: string
  type?: string
  textarea?: boolean
  value: string
  onChange: (v: string) => void
}

function FloatingField({ id, label, type = 'text', textarea, value, onChange }: FieldProps) {
  const [focus, setFocus] = useState(false)
  const active = focus || value.length > 0

  const common = {
    id,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    className:
      'peer w-full bg-transparent px-4 pt-6 pb-2 font-mono text-sm text-white outline-none placeholder:text-transparent',
    placeholder: label,
  }

  return (
    <div className="relative">
      <div
        className={`relative overflow-hidden rounded-xl border transition-all duration-300 ${
          focus
            ? 'border-[#b347ff]/70 bg-white/[0.04] shadow-[0_0_0_4px_rgba(179,71,255,0.12)]'
            : 'border-white/10 bg-white/[0.02]'
        }`}
      >
        {textarea ? (
          <textarea {...common} rows={5} className={`${common.className} resize-none`} />
        ) : (
          <input {...common} type={type} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 font-mono tracking-widest uppercase transition-all duration-200"
          style={{
            top: active ? 6 : 16,
            fontSize: active ? 10 : 13,
            color: focus ? '#5af7ff' : active ? '#b347ff' : '#8a82a8',
          }}
        >
          {active ? `// ${label}` : label}
        </label>
        <span
          aria-hidden
          className="absolute bottom-0 left-0 h-px w-full origin-left transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `scaleX(${focus ? 1 : 0})`,
            background: 'linear-gradient(90deg, #b347ff, #5af7ff, #ff3df0)',
          }}
        />
      </div>
    </div>
  )
}

const socials = [
  { label: 'instagram', glyph: '📸', href: IG_ACCOUNT },
  { label: 'whatsapp', glyph: '💬', href: 'https://wa.me/6285600254072' },
  { label: 'email', glyph: '✉', href: 'mailto:dikilmj@gmail.com' },
  { label: 'github', glyph: '⌥', href: 'https://github.com' },
]

export default function Contact({ email, phone }: Props) {
  const { t } = useT()
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [msg, setMsg] = useState('')
  const [sent, setSent] = useState(false)
  const cardRef = useReveal<HTMLDivElement>()
  const formRef = useReveal<HTMLFormElement>()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(
      `${t('contact.subject_prefix')} ${name || t('contact.new_msg')}`,
    )
    const body = encodeURIComponent(
      `${t('contact.from')} ${from || t('contact.no_email')}\n\n${msg || t('contact.empty')}`,
    )
    window.location.href = `mailto:${email ?? 'dikilmj@gmail.com'}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(() => setSent(false), 2400)
  }

  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t('contact.idx')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div
            ref={cardRef}
            data-reveal=""
            style={{ '--ry': '30px' } as React.CSSProperties}
            className="lg:col-span-5"
          >
            <TiltCard className="glass glass-hover scanlines relative overflow-hidden rounded-2xl p-8">
              <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#5af7ff]/25 blur-3xl" />

              <div className="relative">
                <p className="font-mono text-xs tracking-widest text-[#5af7ff] uppercase">
                  {t('contact.hint')}
                </p>
                <h3 className="mt-2 font-display text-3xl font-bold text-white">
                  {t('contact.heading')}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-mist">
                  {t('contact.body')}
                </p>

                <div className="mt-8 space-y-3 font-mono text-sm">
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="group flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 transition-all hover:border-[#b347ff]/50 hover:bg-white/[0.05]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-md bg-[#b347ff]/15 text-base text-[#b347ff]">
                        ☏
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] tracking-widest text-mist-2 uppercase">
                          {t('contact.phone_label')}
                        </div>
                        <div className="truncate text-white group-hover:text-[#5af7ff]">
                          {phone}
                        </div>
                      </div>
                    </a>
                  )}
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="group flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 transition-all hover:border-[#5af7ff]/50 hover:bg-white/[0.05]"
                    >
                      <span className="grid h-9 w-9 place-items-center rounded-md bg-[#5af7ff]/15 text-base text-[#5af7ff]">
                        ✉
                      </span>
                      <div className="min-w-0">
                        <div className="text-[10px] tracking-widest text-mist-2 uppercase">
                          {t('contact.email_label')}
                        </div>
                        <div className="truncate text-white group-hover:text-[#b347ff]">
                          {email}
                        </div>
                      </div>
                    </a>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-sm text-white transition-all hover:-translate-y-1 hover:border-[#b347ff]/60 hover:bg-[#b347ff]/10"
                      aria-label={s.label}
                    >
                      {s.glyph}
                    </a>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>

          <form
            ref={formRef}
            onSubmit={submit}
            data-reveal=""
            style={{ '--ry': '30px', '--rd': '0.15s' } as React.CSSProperties}
            className="neon-border lg:col-span-7"
          >
            <div className="relative z-[2] space-y-5 p-8">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-mist-2">{t('contact.filename')}</span>
                <span className="flex items-center gap-2 text-[#c6ff00]">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#c6ff00]"
                    style={{ boxShadow: '0 0 10px #c6ff00' }}
                  />
                  {t('contact.online')}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <FloatingField
                  id="name"
                  label={t('contact.field_name')}
                  value={name}
                  onChange={setName}
                />
                <FloatingField
                  id="from"
                  label={t('contact.field_email')}
                  type="email"
                  value={from}
                  onChange={setFrom}
                />
              </div>

              <FloatingField
                id="msg"
                label={t('contact.field_message')}
                textarea
                value={msg}
                onChange={setMsg}
              />

              <div className="flex items-center justify-between gap-4 pt-2">
                <p className="font-mono text-[11px] text-mist-2">
                  {t('contact.privacy')}
                </p>

                <button type="submit" className="btn-magnetic shine">
                  <span>{sent ? t('contact.sent') : t('contact.transmit')}</span>
                  <span aria-hidden>{sent ? '⚡' : '→'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
