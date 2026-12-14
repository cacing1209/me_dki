import { useEffect, useRef } from 'react'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import type { ExperienceItem } from '../lib/parseAbout'
import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'
import { localizeExperience } from '../lib/aboutLocales'
import { EXPERIENCE_LINKS } from '../lib/socials'
import InstagramGlyph from './InstagramGlyph'

// The timeline fill used framer's useScroll, which re-rendered on every scroll
// frame. This writes one scaleY on a composited element instead.
function useTimelineFill(containerRef: React.RefObject<HTMLDivElement | null>) {
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0

    const update = () => {
      raf = 0
      const container = containerRef.current
      const line = lineRef.current
      if (!container || !line) return
      const rect = container.getBoundingClientRect()
      const total = rect.height + window.innerHeight
      const progress = (window.innerHeight - rect.top) / total
      const clamped = Math.min(Math.max(progress / 0.85, 0), 1)
      line.style.transform = `scaleY(${clamped})`
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [containerRef])

  return lineRef
}

function Entry({ item, index }: { item: ExperienceItem; index: number }) {
  const { t, lang } = useT()
  const ref = useReveal<HTMLDivElement>()
  const local = localizeExperience(item, lang)
  const docsLink = EXPERIENCE_LINKS[item.title]

  return (
    <div
      ref={ref}
      data-reveal=""
      style={
        { '--rx': '30px', '--rd': `${Math.min(index, 8) * 0.08}s` } as React.CSSProperties
      }
      className="relative"
    >
      {/* node */}
      <div className="absolute top-3 -left-[26px] md:-left-[42px]">
        <div className="relative flex h-5 w-5 items-center justify-center">
          <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#b347ff]" />
          <span
            className="relative h-3 w-3 rounded-full"
            style={{
              background: 'radial-gradient(circle, #fff, #b347ff 60%)',
              boxShadow: '0 0 14px rgba(179,71,255,0.9)',
            }}
          />
        </div>
      </div>

      <TiltCard className="glass glass-hover group rounded-xl p-6 md:p-7">
        <div className="mb-2 flex items-center gap-3">
          {item.year && (
            <span
              className="font-mono text-xs text-[#5af7ff]"
              style={{ textShadow: '0 0 12px rgba(90,247,255,0.6)' }}
            >
              @{item.year}
            </span>
          )}
          <span className="font-mono text-[10px] tracking-widest text-mist-2 uppercase">
            {t('exp.role')}
          </span>
        </div>

        <h3 className="font-display text-xl font-bold text-white md:text-2xl">
          {local.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-mist md:text-base">
          {local.description}
        </p>

        {item.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-mist transition-all group-hover:border-[#b347ff]/40 group-hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {docsLink && (
          <a
            href={docsLink}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#5af7ff] transition-all hover:text-white"
          >
            <InstagramGlyph />
            <span>{t('exp.docs')} →</span>
          </a>
        )}
      </TiltCard>
    </div>
  )
}

export default function Experience({ items }: { items: ExperienceItem[] }) {
  const { t } = useT()
  const containerRef = useRef<HTMLDivElement>(null)
  const lineRef = useTimelineFill(containerRef)

  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          index={t('exp.idx')}
          title={t('exp.title')}
          subtitle={t('exp.subtitle')}
        />

        <div ref={containerRef} className="relative pl-8 md:pl-16">
          {/* Timeline track */}
          <div className="absolute top-0 bottom-0 left-2 w-px bg-white/10 md:left-6" />
          <div
            ref={lineRef}
            className="absolute top-0 bottom-0 left-2 w-px origin-top will-change-transform md:left-6"
            style={{
              transform: 'scaleY(0)',
              background: 'linear-gradient(180deg, #b347ff, #5af7ff, #ff3df0)',
            }}
          />

          <div className="space-y-10">
            {items.map((item, i) => (
              <Entry key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
