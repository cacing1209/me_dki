import { useEffect, useState } from 'react'
import { useT } from '../lib/i18n'
import { useTheme } from '../lib/theme'
import type { Lang } from '../lib/translations'

const ROLES: Record<Lang, string[]> = {
  en: [
    'IoT Engineer',
    'Hardware Tinkerer',
    'Microcontroller Hacker',
    'Maker',
    'MQTT Wizard',
  ],
  id: [
    'Insinyur IoT',
    'Penjelajah Hardware',
    'Penjinak Microcontroller',
    'Maker',
    'Penyetel MQTT',
  ],
}

// One timer chain drives the typewriter. The previous version re-ran an effect
// (and allocated a timeout) on every character state change.
function useTyping(words: string[], speed = 90, pause = 1300) {
  const [text, setText] = useState('')

  useEffect(() => {
    let word = 0
    let len = 0
    let deleting = false
    let timer = 0

    const step = () => {
      const current = words[word % words.length]
      if (deleting) {
        len -= 1
        setText(current.slice(0, len))
        if (len <= 0) {
          deleting = false
          word += 1
        }
        timer = window.setTimeout(step, speed / 2)
        return
      }

      len += 1
      setText(current.slice(0, len))
      if (len === current.length) {
        deleting = true
        timer = window.setTimeout(step, pause)
        return
      }
      timer = window.setTimeout(step, speed)
    }

    setText('')
    timer = window.setTimeout(step, speed)
    return () => clearTimeout(timer)
  }, [words, speed, pause])

  return text
}

type Floater = {
  label: string
  pos: React.CSSProperties
}

const FLOATERS: Floater[] = [
  { label: '{ }', pos: { top: '14%', left: '8%' } },
  { label: '</>', pos: { top: '24%', right: '10%' } },
  { label: '⌬', pos: { bottom: '22%', left: '12%' } },
  { label: '⚡', pos: { bottom: '18%', right: '14%' } },
  { label: '#!', pos: { top: '50%', left: '5%' } },
  { label: '◉', pos: { top: '60%', right: '6%' } },
]

function CelestialToggle() {
  const [theme, toggleTheme] = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className="absolute top-10 left-1/2 z-20 -translate-x-1/2 sm:top-14 md:top-16">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={isDark ? 'switch to light mode' : 'switch to dark mode'}
        aria-pressed={!isDark}
        className="group relative block cursor-pointer bg-transparent p-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        style={{ width: 120, height: 120 }}
      >
        {/* halo */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            background: isDark
              ? 'radial-gradient(circle, rgba(200,210,255,0.30) 0%, rgba(140,160,220,0.10) 40%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255,220,140,0.55) 0%, rgba(255,170,80,0.20) 40%, transparent 70%)',
            transform: isDark ? 'scale(1)' : 'scale(1.15)',
          }}
        />

        {/* both bodies are mounted; only opacity/transform cross-fades */}
        <div className="absolute inset-0 grid place-items-center">
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            aria-hidden
            className="col-start-1 row-start-1 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isDark ? 1 : 0,
              transform: isDark ? 'scale(1) rotate(0deg)' : 'scale(0.5) rotate(90deg)',
            }}
          >
            <defs>
              <radialGradient id="moon-g" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#fbf6ff" />
                <stop offset="60%" stopColor="#dcd6ff" />
                <stop offset="100%" stopColor="#9aa3d6" />
              </radialGradient>
            </defs>
            <circle cx="30" cy="30" r="22" fill="url(#moon-g)" />
            <circle cx="22" cy="24" r="2.4" fill="rgba(120,130,180,0.35)" />
            <circle cx="36" cy="22" r="1.6" fill="rgba(120,130,180,0.30)" />
            <circle cx="34" cy="36" r="3" fill="rgba(120,130,180,0.30)" />
            <circle cx="24" cy="38" r="1.8" fill="rgba(120,130,180,0.25)" />
          </svg>

          <svg
            width="80"
            height="80"
            viewBox="0 0 80 80"
            aria-hidden
            className="col-start-1 row-start-1 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              opacity: isDark ? 0 : 1,
              transform: isDark ? 'scale(0.5) rotate(-90deg)' : 'scale(1) rotate(0deg)',
            }}
          >
            <defs>
              <radialGradient id="sun-g" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#fff7d6" />
                <stop offset="60%" stopColor="#ffd27f" />
                <stop offset="100%" stopColor="#ff9d3d" />
              </radialGradient>
            </defs>
            <g
              className={isDark ? undefined : 'spin-cw'}
              style={
                { '--dur': '28s', transformOrigin: '40px 40px' } as React.CSSProperties
              }
            >
              {Array.from({ length: 8 }, (_, i) => (
                <rect
                  key={i}
                  x="38.5"
                  y="4"
                  width="3"
                  height="12"
                  rx="1.5"
                  fill="#ffd27f"
                  transform={`rotate(${i * 45} 40 40)`}
                />
              ))}
            </g>
            <circle cx="40" cy="40" r="18" fill="url(#sun-g)" />
          </svg>
        </div>
      </button>
    </div>
  )
}

export default function Hero({ name = 'diki' }: { name?: string }) {
  const { t, lang } = useT()
  const role = useTyping(ROLES[lang])
  const heading = `${t('hero.greeting')} ${name}`

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      <CelestialToggle />

      {/* floating orbital icons — CSS loops, hidden on small screens */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        {FLOATERS.map((f, i) => (
          <div
            key={f.label}
            className="float-icon fade-up absolute font-mono text-2xl text-[#b347ff]/60 sm:text-3xl"
            style={
              {
                ...f.pos,
                '--dur': `${5 + i}s`,
                '--d': `${i * 0.4}s`,
              } as React.CSSProperties
            }
          >
            {f.label}
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div
          className="glass fade-up mb-8 inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs text-mist"
          style={{ '--d': '0.3s' } as React.CSSProperties}
        >
          <span className="relative flex h-2 w-2">
            <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#c6ff00]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#c6ff00]" />
          </span>
          {t('hero.badge')}
        </div>

        {/* The gradient is painted with background-clip:text, so the animated
            element must be the same box that carries the gradient — per-letter
            children would clip to transparent. */}
        <h1 className="font-display relative text-[clamp(2rem,9vw,8.5rem)] leading-[0.95] font-extrabold whitespace-nowrap text-white">
          <span
            key={lang}
            className="glitch-text text-gradient drop-in"
            style={{ '--d': '0.5s' } as React.CSSProperties}
            data-text={heading}
          >
            {heading}
          </span>
        </h1>

        <div
          className="fade-up mt-8 flex flex-wrap items-center justify-center gap-2 font-mono text-base sm:text-lg md:text-xl"
          style={{ '--d': '1.4s', '--ry': '30px' } as React.CSSProperties}
        >
          <span className="text-[#b347ff]">&gt;</span>
          <span className="text-mist">{t('hero.role_label')}</span>
          <span className="text-[#5af7ff]">=</span>
          <span className="text-[#c6ff00]">"</span>
          <span className="terminal-caret min-w-[1ch] text-white">{role}</span>
          <span className="text-[#c6ff00]">"</span>
        </div>

        <p
          className="fade-up mt-8 max-w-xl text-base text-balance text-mist md:text-lg"
          style={{ '--d': '1.7s' } as React.CSSProperties}
        >
          {t('hero.tagline_pre')}{' '}
          <span className="font-mono text-white">ESP32</span>,{' '}
          <span className="font-mono text-white">Arduino</span>,{' '}
          {t('hero.tagline_and')}{' '}
          <span className="font-mono text-white">Raspberry Pi</span>.{' '}
          {t('hero.tagline_post')}
        </p>

        <div
          className="fade-up mt-10 flex flex-wrap items-center justify-center gap-4"
          style={{ '--d': '2s' } as React.CSSProperties}
        >
          <a href="#projects" className="btn-magnetic shine">
            <span>{t('hero.cta_projects')}</span>
            <span aria-hidden>→</span>
          </a>
          <a href="#contact" className="btn-magnetic ghost">
            <span>{t('hero.cta_contact')}</span>
          </a>
        </div>

        <div
          className="fade-up absolute bottom-6 left-1/2 -translate-x-1/2"
          style={{ '--d': '2.4s', '--ry': '0px' } as React.CSSProperties}
        >
          <div
            className="float-icon flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1"
            style={{ '--dur': '1.6s' } as React.CSSProperties}
          >
            <span className="h-2 w-1 rounded-full bg-gradient-to-b from-[#b347ff] to-[#5af7ff]" />
          </div>
        </div>
      </div>
    </section>
  )
}
