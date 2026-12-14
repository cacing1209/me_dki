import SectionHeading from './SectionHeading'
import { useT } from '../lib/i18n'
import { useReveal } from '../lib/reveal'

type Skill = {
  name: string
  glyph: string
  color: string
  category: 'lang' | 'hw' | 'proto' | 'tool'
  href: string
}

const WIKI = 'https://en.wikipedia.org/wiki/'
const skills: Skill[] = [
  { name: 'C++', glyph: 'C++', color: '#00599C', category: 'lang', href: `${WIKI}C%2B%2B` },
  { name: 'C', glyph: 'C', color: '#A8B9CC', category: 'lang', href: `${WIKI}C_(programming_language)` },
  { name: 'Python', glyph: 'Py', color: '#FFD43B', category: 'lang', href: `${WIKI}Python_(programming_language)` },
  { name: 'TypeScript', glyph: 'TS', color: '#3178C6', category: 'lang', href: `${WIKI}TypeScript` },
  { name: 'ESP32', glyph: '⌬32', color: '#E7352C', category: 'hw', href: `${WIKI}ESP32` },
  { name: 'ESP8266', glyph: '⌬86', color: '#0066B3', category: 'hw', href: `${WIKI}ESP8266` },
  { name: 'Arduino', glyph: '◑', color: '#00979D', category: 'hw', href: `${WIKI}Arduino` },
  { name: 'STM32', glyph: '◈', color: '#3cb4e5', category: 'hw', href: `${WIKI}STM32` },
  { name: 'Raspberry Pi', glyph: '🍓', color: '#A22846', category: 'hw', href: `${WIKI}Raspberry_Pi` },
  { name: 'FreeRTOS', glyph: '⇄', color: '#5af7ff', category: 'hw', href: `${WIKI}FreeRTOS` },
  { name: 'MQTT', glyph: '≋', color: '#660066', category: 'proto', href: `${WIKI}MQTT` },
  { name: 'BLE', glyph: '∿', color: '#0082FC', category: 'proto', href: `${WIKI}Bluetooth_Low_Energy` },
  { name: 'RFID', glyph: ')))', color: '#5af7ff', category: 'proto', href: `${WIKI}Radio-frequency_identification` },
  { name: 'AES', glyph: '⚿', color: '#c6ff00', category: 'proto', href: `${WIKI}Advanced_Encryption_Standard` },
  { name: 'SPI', glyph: '⇶', color: '#ff9f1c', category: 'proto', href: `${WIKI}Serial_Peripheral_Interface` },
  { name: 'React', glyph: '⚛', color: '#61DAFB', category: 'lang', href: `${WIKI}React_(software)` },
  { name: 'Django', glyph: 'dj', color: '#20A17C', category: 'lang', href: `${WIKI}Django_(web_framework)` },
  { name: 'Node.js', glyph: '⬢', color: '#5FA04E', category: 'lang', href: `${WIKI}Node.js` },
  { name: 'PostgreSQL', glyph: '🐘', color: '#4169E1', category: 'tool', href: `${WIKI}PostgreSQL` },
  { name: 'Docker', glyph: '🐳', color: '#2496ED', category: 'tool', href: `${WIKI}Docker_(software)` },
  { name: 'Linux', glyph: '🐧', color: '#FCC624', category: 'tool', href: `${WIKI}Linux` },
  { name: 'Git', glyph: '⑂', color: '#F05032', category: 'tool', href: `${WIKI}Git` },
  { name: 'EasyEDA', glyph: '⚒', color: '#1762a8', category: 'tool', href: `${WIKI}EasyEDA` },
  { name: 'JLCPCB', glyph: '▤', color: '#ff3df0', category: 'tool', href: 'https://en.wikipedia.org/wiki/Special:Search?search=JLCPCB' },
]

const orbitItems = ['ESP32', 'Arduino', 'Python', 'C++', 'MQTT', 'RFID']
const ORBIT_RADIUS = 180

function SkillTile({ skill, index }: { skill: Skill; index: number }) {
  const ref = useReveal<HTMLAnchorElement>()
  return (
    <a
      ref={ref}
      href={skill.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${skill.name} on Wikipedia`}
      data-reveal=""
      style={
        {
          '--ry': '20px',
          '--rs': '0.8',
          '--rd': `${Math.min(index, 12) * 0.04}s`,
        } as React.CSSProperties
      }
      className="glass glass-hover group relative flex aspect-square flex-col items-center justify-center gap-2 overflow-hidden rounded-xl p-3 no-underline transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
    >
      <div
        className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 30%, ${skill.color}30, transparent 65%)`,
        }}
      />
      <div
        className="font-display text-2xl font-bold transition-transform group-hover:scale-110"
        style={{ color: skill.color, textShadow: `0 0 20px ${skill.color}` }}
      >
        {skill.glyph}
      </div>
      <div className="font-mono text-[11px] text-mist transition-colors group-hover:text-white">
        {skill.name}
      </div>
      <div
        className="absolute -bottom-1 left-1/2 h-px w-3/4 origin-center -translate-x-1/2 scale-x-0 transition-transform group-hover:scale-x-100"
        style={{ background: skill.color }}
      />
    </a>
  )
}

export default function Skills() {
  const { t } = useT()

  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index={t('skills.idx')}
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Orbit visual */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center">
              {[1, 2, 3].map((r) => (
                <div
                  key={r}
                  className="absolute rounded-full border border-white/10"
                  style={{ width: `${r * 33}%`, height: `${r * 33}%` }}
                />
              ))}

              {/* core */}
              <div
                className="spin-cw absolute z-10 flex h-24 w-24 items-center justify-center rounded-full font-display font-bold text-white"
                style={
                  {
                    '--dur': '20s',
                    background:
                      'radial-gradient(circle, rgba(179,71,255,0.95) 0%, rgba(90,247,255,0.7) 60%, rgba(255,61,240,0.4) 100%)',
                    boxShadow:
                      '0 0 60px rgba(179,71,255,0.7), inset 0 0 30px rgba(255,255,255,0.4)',
                  } as React.CSSProperties
                }
              >
                <span className="text-2xl">{'<dki/>'}</span>
              </div>

              {/* orbiting items — pure CSS keyframes, one element each */}
              {orbitItems.map((item, i) => {
                const duration = 18 + (i % 3) * 5
                return (
                  <div
                    key={item}
                    className="orbit-chip"
                    style={
                      {
                        '--r': `${ORBIT_RADIUS}px`,
                        '--dur': `${duration}s`,
                        '--delay': `${-(duration / orbitItems.length) * i}s`,
                      } as React.CSSProperties
                    }
                  >
                    <span className="glass block rounded-full px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-white">
                      {item}
                    </span>
                  </div>
                )
              })}

              <div
                className="absolute inset-0 -z-10 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(179,71,255,0.25) 0%, transparent 60%)',
                  filter: 'blur(40px)',
                }}
              />
            </div>
          </div>

          {/* Grid of all skills */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {skills.map((s, i) => (
                <SkillTile key={s.name} skill={s} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
