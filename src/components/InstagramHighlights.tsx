import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'
import { IG_ACCOUNT, IG_HIGHLIGHTS } from '../lib/socials'
import InstagramGlyph from './InstagramGlyph'
import type { TKey } from '../lib/translations'

type Card = {
  href: string
  accent: string
  title: TKey
  desc: TKey
  glyph: string
}

const CARDS: Card[] = [
  {
    href: IG_HIGHLIGHTS.coding,
    accent: '#b347ff',
    title: 'hl.coding_title',
    desc: 'hl.coding_desc',
    glyph: '⌬',
  },
  {
    href: IG_HIGHLIGHTS.medical,
    accent: '#5af7ff',
    title: 'hl.medical_title',
    desc: 'hl.medical_desc',
    glyph: '✚',
  },
]

function HighlightCard({ card, index }: { card: Card; index: number }) {
  const { t } = useT()
  const ref = useReveal<HTMLAnchorElement>()

  return (
    <a
      ref={ref}
      href={card.href}
      target="_blank"
      rel="noreferrer"
      data-reveal=""
      style={
        {
          '--rs': '0.96',
          '--rd': `${0.1 + index * 0.12}s`,
          background: `linear-gradient(135deg, ${card.accent}10, transparent 60%), rgba(255,255,255,0.02)`,
        } as React.CSSProperties
      }
      className="group glass glass-hover relative flex items-center gap-5 overflow-hidden rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 md:p-6"
    >
      {/* story ring — one composited rotation */}
      <div className="relative shrink-0">
        <span
          aria-hidden
          className="spin-cw absolute -inset-1 rounded-full"
          style={
            {
              '--dur': '6s',
              background: `conic-gradient(from 0deg, ${card.accent}, #ff3df0, #c6ff00, ${card.accent})`,
              opacity: 0.85,
            } as React.CSSProperties
          }
        />
        <div
          className="relative grid h-14 w-14 place-items-center rounded-full bg-[#0a0612] font-display text-2xl"
          style={{
            color: card.accent,
            textShadow: `0 0 18px ${card.accent}`,
            boxShadow: `inset 0 0 0 2px ${card.accent}40`,
          }}
        >
          {card.glyph}
        </div>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-mist-2 uppercase">
          <InstagramGlyph size={20} />
          <span>highlight</span>
        </div>
        <div className="mt-1 truncate font-display text-lg font-bold text-white md:text-xl">
          {t(card.title)}
        </div>
        <div className="mt-1 line-clamp-2 text-xs text-mist md:text-sm">
          {t(card.desc)}
        </div>
      </div>

      <span
        className="hidden shrink-0 font-mono text-xs transition-transform group-hover:translate-x-1 sm:block"
        style={{ color: card.accent }}
      >
        {t('hl.open')}
      </span>
    </a>
  )
}

export default function InstagramHighlights() {
  const { t } = useT()
  const headRef = useReveal<HTMLDivElement>()

  return (
    <div className="mb-12">
      <div
        ref={headRef}
        data-reveal=""
        style={{ '--ry': '30px' } as React.CSSProperties}
        className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between"
      >
        <div>
          <p className="font-mono text-[11px] tracking-[0.4em] text-[#ff3df0] uppercase">
            {t('hl.eyebrow')}
          </p>
          <h3 className="mt-2 max-w-2xl font-display text-2xl font-bold text-white md:text-3xl">
            {t('hl.title')}
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-mist md:text-base">
            {t('hl.subtitle')}
          </p>
        </div>

        <a
          href={IG_ACCOUNT}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-xs text-mist transition-all hover:border-[#ff3df0]/60 hover:bg-[#ff3df0]/10 hover:text-white"
        >
          <InstagramGlyph size={20} />
          <span>{t('hl.follow')}</span>
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {CARDS.map((c, i) => (
          <HighlightCard key={c.href} card={c} index={i} />
        ))}
      </div>
    </div>
  )
}
