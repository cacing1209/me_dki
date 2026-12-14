import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'
import type { TKey } from '../lib/translations'

const FACTS: { label: TKey; value: TKey; icon: string }[] = [
  { label: 'about.fact_discipline', value: 'about.fact_discipline_v', icon: '⌬' },
  { label: 'about.fact_years', value: 'about.fact_years_v', icon: '⏱' },
  { label: 'about.fact_learning', value: 'about.fact_learning_v', icon: '📡' },
  { label: 'about.fact_lang', value: 'about.fact_lang_v', icon: '⚡' },
]

function Fact({
  label,
  value,
  icon,
  index,
}: {
  label: string
  value: string
  icon: string
  index: number
}) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ '--rx': '30px', '--rd': `${index * 0.1}s` } as React.CSSProperties}
    >
      <TiltCard className="glass glass-hover group flex items-center gap-4 rounded-xl p-5">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-xl"
          style={{
            background:
              'linear-gradient(135deg, rgba(179,71,255,0.3), rgba(90,247,255,0.2))',
          }}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[10px] tracking-widest text-mist-2 uppercase">
            {label}
          </div>
          <div className="truncate text-base font-semibold text-white">{value}</div>
        </div>
      </TiltCard>
    </div>
  )
}

export default function About() {
  const { t } = useT()
  const bodyRef = useReveal<HTMLDivElement>()

  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t('about.idx')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div
            ref={bodyRef}
            data-reveal=""
            style={{ '--ry': '30px' } as React.CSSProperties}
            className="lg:col-span-7"
          >
            <TiltCard className="glass glass-hover scanlines relative h-full overflow-hidden rounded-2xl p-8 md:p-10">
              <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#b347ff]/30 blur-3xl" />
              <div className="relative">
                <div className="mb-6 flex items-center gap-2 font-mono text-xs text-mist-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff5d5d]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffb84d]" />
                  <span className="h-2 w-2 rounded-full bg-[#5dff8e]" />
                  <span className="ml-3">{t('about.filename')}</span>
                </div>

                <p className="text-lg leading-relaxed text-mist md:text-xl">
                  {t('about.body1_pre')}{' '}
                  <span className="font-semibold text-white">
                    {t('about.body1_role')}
                  </span>{' '}
                  {t('about.body1_post')}{' '}
                  <span className="font-mono text-[#5af7ff]">ESP32</span>,{' '}
                  <span className="font-mono text-[#5af7ff]">ESP8266</span>,{' '}
                  <span className="font-mono text-[#5af7ff]">Arduino Mega</span>
                  {t('about.body1_tail')}
                </p>
                <p className="mt-5 text-base leading-relaxed text-mist-2 md:text-lg">
                  {t('about.body2_pre')}{' '}
                  <em className="text-white">{t('about.body2_emph')}</em>{' '}
                  {t('about.body2_post')}
                </p>

                <div className="mt-8 grid gap-2 font-mono text-sm">
                  <div className="code-line">
                    <span className="kw">const</span> <span className="fn">stack</span>{' '}
                    ={' '}
                    <span className="str">
                      ['c++', 'python', 'esp-idf', 'mqtt', 'django', 'react']
                    </span>
                    ;
                  </div>
                  <div className="code-line">
                    <span className="kw">while</span> (alive){' '}
                    <span className="num">{'{'}</span> solder(); flash(); debug();
                    deploy(); <span className="num">{'}'}</span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>

          <div className="grid gap-4 lg:col-span-5">
            {FACTS.map((f, i) => (
              <Fact
                key={f.label}
                label={t(f.label)}
                value={t(f.value)}
                icon={f.icon}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
