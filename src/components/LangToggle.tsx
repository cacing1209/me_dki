import { useT } from '../lib/i18n'
import type { Lang } from '../lib/translations'

const OPTIONS: { id: Lang; label: string; flag: string }[] = [
  { id: 'en', label: 'EN', flag: '🇬🇧' },
  { id: 'id', label: 'ID', flag: '🇮🇩' },
]

export default function LangToggle() {
  const { lang, setLang } = useT()
  const index = OPTIONS.findIndex((o) => o.id === lang)

  return (
    <div
      className="relative flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 font-mono text-[10px] tracking-widest uppercase"
      role="group"
      aria-label="Language switch"
    >
      {/* single sliding pill — a CSS transform transition, not a layout animation */}
      <span
        aria-hidden
        className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          background: 'linear-gradient(135deg, #b347ff, #5af7ff)',
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {OPTIONS.map((opt) => {
        const active = lang === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => setLang(opt.id)}
            className={`relative z-10 flex flex-1 items-center justify-center gap-1 rounded-full px-2.5 py-1 transition-colors ${
              active ? 'text-[#0a0612]' : 'text-mist hover:text-white'
            }`}
          >
            <span aria-hidden>{opt.flag}</span>
            <span>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
