export type ExperienceItem = {
  year?: string
  title: string
  description: string
  tags: string[]
}

export type ProjectItem = {
  title: string
  description: string
  tags: string[]
}

export type AboutData = {
  experience: ExperienceItem[]
  projects: ProjectItem[]
  contact: {
    phone?: string
    email?: string
    raw: string
  }
}

const TECH_TAGS: Record<string, string> = {
  esp32: 'ESP32',
  esp8266: 'ESP8266',
  'esp-idf': 'ESP-IDF',
  'wt32-eth01': 'WT32-ETH01',
  arduinomega: 'Arduino Mega',
  arduinomega2560: 'Arduino Mega 2560',
  stm32: 'STM32',
  freertos: 'FreeRTOS',
  raspberry: 'Raspberry Pi',
  pn532: 'PN532',
  hx711: 'HX711',
  ws2811: 'WS2811',
  hub75: 'HUB75',
  dfplayer: 'DFPlayer',
  littlefs: 'LittleFS',
  ota: 'OTA',
  spi: 'SPI',
  ethernet: 'Ethernet',
  ble: 'BLE',
  rfid: 'RFID',
  nvs: 'NVS',
  aes: 'AES',
  mqtt: 'MQTT',
  http: 'HTTP',
  serial: 'Serial',
  docker: 'Docker',
  django: 'Django',
  react: 'React',
  postgresql: 'PostgreSQL',
  sqlite: 'SQLite',
  prisma: 'Prisma',
  bun: 'Bun',
  'node.js': 'Node.js',
  electron: 'Electron',
  vite: 'Vite',
  unity: 'Unity',
  telegram: 'Telegram',
  discord: 'Discord',
  pptx: 'PPTX',
  llm: 'LLM',
  platformio: 'PlatformIO',
  python: 'Python',
  'c++': 'C++',
  c: 'C',
  easyeda: 'EasyEDA',
  lcsc: 'LCSC',
  jlcpcb: 'JLCPCB',
  ekg: 'EKG',
  ecg: 'ECG',
  xray: 'X-Ray',
  treadmill: 'Treadmill',
}

// `key` may contain +, -, . — plain \b boundaries break on those, so the
// neighbours are checked explicitly instead.
function tagRegex(key: string): RegExp {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?<![\\w+.-])${escaped}(?![\\w+.-])`, 'i')
}

const TAG_MATCHERS = Object.entries(TECH_TAGS).map(([key, label]) => ({
  re: tagRegex(key),
  label,
}))

function extractTags(line: string): string[] {
  const found = new Set<string>()
  for (const { re, label } of TAG_MATCHERS) {
    if (re.test(line)) found.add(label)
  }
  return Array.from(found)
}

function extractYear(line: string): string | undefined {
  const m = line.match(/\b(19|20)\d{2}\b/)
  return m?.[0]
}

function cleanItem(line: string): string {
  return line
    .replace(/^[-*•]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function cleanDescription(text: string): string {
  if (!text) return text
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Each source line is `-[Title] description` with an optional leading year:
// `-2022 [Title] description`.
function splitEntry(line: string) {
  const cleaned = cleanItem(line)
  const year = extractYear(cleaned)
  const titleMatch = cleaned.match(/\[([^\]]+)\]/)
  const title = titleMatch?.[1].trim() ?? 'Project'
  const description = cleanDescription(
    cleaned
      .replace(titleMatch?.[0] ?? '', '')
      .replace(year ?? '', '')
      .replace(/^[-,\s]+/, '')
      .trim(),
  )
  return { year, title, description, tags: extractTags(cleaned) }
}

export function parseAbout(raw: string): AboutData {
  const lines = raw.split(/\r?\n/).map((l) => l.trim())

  const sections: Record<string, string[]> = {
    experience: [],
    project: [],
    contact: [],
  }
  let current: keyof typeof sections | null = null

  for (const line of lines) {
    if (!line) continue
    const lower = line.toLowerCase()
    if (/^experience\b/.test(lower)) {
      current = 'experience'
      continue
    }
    if (/^project[s:]?\b/.test(lower) || /^projek/.test(lower)) {
      current = 'project'
      continue
    }
    if (/^contact[:\b]/.test(lower)) {
      current = 'contact'
      sections.contact.push(line.replace(/^contact:?/i, '').trim())
      continue
    }
    if (current) sections[current].push(line)
  }

  const experience: ExperienceItem[] = sections.experience
    .filter((l) => l.length)
    .map(splitEntry)

  const projects: ProjectItem[] = sections.project
    .filter((l) => l.length)
    .map((line) => {
      const { title, description, tags } = splitEntry(line)
      return { title, description, tags }
    })

  const contactRaw = sections.contact.join(' ')
  const phoneMatch = contactRaw.match(/(\+?\d[\d\s-]{7,})/)
  const emailMatch = contactRaw.match(/[\w.+-]+@[\w-]+\.[\w.-]+/)

  return {
    experience,
    projects,
    contact: {
      phone: phoneMatch?.[1].replace(/\s+/g, '').trim(),
      email: emailMatch?.[0],
      raw: contactRaw,
    },
  }
}
