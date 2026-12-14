import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import InstagramHighlights from './InstagramHighlights'
import InstagramGlyph from './InstagramGlyph'
import type { ProjectItem } from '../lib/parseAbout'
import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'
import { localizeProject } from '../lib/aboutLocales'
import { PROJECT_DEFAULT_LINK } from '../lib/socials'

const ACCENTS = ['#b347ff', '#5af7ff', '#ff3df0', '#c6ff00']
const GLYPHS = ['⌬', '◉', '⚡', '✦']

function ProjectCard({ item, index }: { item: ProjectItem; index: number }) {
  const { t, lang } = useT()
  const ref = useReveal<HTMLElement>()
  const accent = ACCENTS[index % ACCENTS.length]
  const local = localizeProject(item, lang)

  return (
    <article
      ref={ref}
      data-reveal=""
      style={
        {
          '--ry': '40px',
          '--rs': '0.95',
          '--rd': `${Math.min(index, 8) * 0.08}s`,
        } as React.CSSProperties
      }
      className="lg:col-span-6"
    >
      <TiltCard className="group relative h-full overflow-hidden rounded-2xl">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `linear-gradient(135deg, ${accent}25, transparent 60%)`,
          }}
        />
        <div className="glass glass-hover scanlines relative h-full overflow-hidden rounded-2xl p-7 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="font-mono text-[11px] tracking-widest text-mist-2 uppercase">
              {t('proj.label')}_{String(index + 1).padStart(2, '0')}
            </div>
            <div
              className="wobble-slow font-display text-3xl font-black"
              style={
                {
                  '--d': `${index * 0.4}s`,
                  color: accent,
                  textShadow: `0 0 20px ${accent}`,
                } as React.CSSProperties
              }
            >
              {GLYPHS[index % GLYPHS.length]}
            </div>
          </div>

          <h3 className="font-display text-2xl font-bold text-white md:text-3xl">
            {local.title}
          </h3>

          <div
            className="mt-2 font-mono text-[11px] tracking-wide"
            style={{ color: accent }}
          >
            {t('proj.tagline')}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-mist md:text-[15px]">
            {local.description}
          </p>

          {item.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border px-2 py-0.5 font-mono text-[10px] transition-all"
                  style={{
                    borderColor: `${accent}40`,
                    color: accent,
                    background: `${accent}10`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/5 pt-5 font-mono text-xs">
            <span className="flex items-center gap-2 text-mist-2">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full"
                style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
              />
              <span style={{ color: accent }}>{t('proj.deployed')}</span>
            </span>
            <a
              href={PROJECT_DEFAULT_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 transition-all hover:border-white/30 hover:bg-white/[0.06] hover:text-white"
              style={{ color: accent }}
            >
              <InstagramGlyph />
              <span>{t('proj.see_on_ig')}</span>
            </a>
          </div>

          <div
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: `radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), ${accent}25, transparent 40%)`,
            }}
          />
        </div>
      </TiltCard>
    </article>
  )
}

export default function Projects({ items }: { items: ProjectItem[] }) {
  const { t } = useT()
  const leftRef = useReveal<HTMLElement>()
  const rightRef = useReveal<HTMLElement>()

  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t('proj.idx')}
          title={t('proj.title')}
          subtitle={t('proj.subtitle')}
        />

        <InstagramHighlights />

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* left decorative card — top-aligned */}
          <aside
            ref={leftRef}
            data-reveal=""
            style={{ '--rx': '-30px' } as React.CSSProperties}
            className="lg:col-span-3"
          >
            <div className="glass relative overflow-hidden rounded-2xl p-5">
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background: 'linear-gradient(135deg, #b347ff20, transparent 70%)',
                }}
              />
              <div className="font-mono text-[10px] tracking-widest text-mist-2 uppercase">
                {t('proj.side_builds')}
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-mist">
                {(['proj.b_water', 'proj.b_locker', 'proj.b_motor', 'proj.b_nurse'] as const).map(
                  (key) => (
                    <li key={key} className="flex items-center gap-2">
                      <span className="text-[#b347ff]">→</span> {t(key)}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </aside>

          {items.map((p, i) => (
            <ProjectCard key={p.title} item={p} index={i} />
          ))}

          {/* right decorative card — top-aligned */}
          <aside
            ref={rightRef}
            data-reveal=""
            style={{ '--rx': '30px' } as React.CSSProperties}
            className="lg:col-span-3"
          >
            <div className="glass relative overflow-hidden rounded-2xl p-5">
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background: 'linear-gradient(225deg, #5af7ff20, transparent 70%)',
                }}
              />
              <div className="font-mono text-[10px] tracking-widest text-mist-2 uppercase">
                {t('proj.side_flow')}
              </div>
              <ul className="mt-3 space-y-2 font-mono text-xs text-mist">
                {['EasyEDA', 'LCSC', 'JLCPCB'].map((step) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="text-[#5af7ff]">→</span> {step}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
