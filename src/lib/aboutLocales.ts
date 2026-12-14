import type { Lang } from './translations'
import type { ExperienceItem, ProjectItem } from './parseAbout'

type LocalText = { title: string; description: string }
type LocalEntry = Record<Lang, LocalText>

// Keyed by the `[Title]` marker in aboutme.txt — used to provide clean,
// translated copy for the Indonesian source content.
const EXPERIENCE_LOCALES: Record<string, LocalEntry> = {
  'IoT Engineer': {
    en: {
      title: 'IoT Engineer (Freelance)',
      description:
        'Firmware and hardware for local devices: ESP32, ESP8266, Arduino Mega, STM32. C++ on PlatformIO, Python for tooling. Custom PCBs end-to-end — schematic in EasyEDA, boards from JLCPCB, parts from LCSC.',
    },
    id: {
      title: 'IoT Engineer (Serabutan)',
      description:
        'Firmware dan hardware untuk device lokal: ESP32, ESP8266, Arduino Mega, STM32. C++ di PlatformIO, Python buat tooling. PCB custom dari awal — skematik di EasyEDA, board dari JLCPCB, komponen dari LCSC.',
    },
  },
  'IoT Backend & Dashboard': {
    en: {
      title: 'IoT Backend & Dashboard Developer',
      description:
        'The other half of every build: Django + React + PostgreSQL behind Docker, MQTT brokers, Electron desktop apps. Firmware through to the web app that the operations team actually uses.',
    },
    id: {
      title: 'Developer Backend & Dashboard IoT',
      description:
        'Separuh lain dari tiap alat: Django + React + PostgreSQL di balik Docker, broker MQTT, aplikasi desktop Electron. Dari firmware sampai web app yang benar-benar dipakai tim operasional.',
    },
  },
  'Medical Equipment Technician': {
    en: {
      title: 'Medical Equipment Technician',
      description:
        '@ RSSA Malang. Repaired X-ray, dental units, infusion pumps, EKG/ECG, and treadmills — debugging hardware that absolutely cannot fail.',
    },
    id: {
      title: 'Teknisi Alat Kesehatan',
      description:
        '@ RSSA Malang. Memperbaiki X-ray, dental, infusion pump, EKG/ECG, dan treadmill — debug perangkat yang benar-benar nggak boleh gagal.',
    },
  },
  'HVAC Team Lead & Field Technician': {
    en: {
      title: 'HVAC Team Lead & Field Technician',
      description:
        'AC cassette, split, and central systems. Led the field team.',
    },
    id: {
      title: 'Team Lead & Teknisi Lapangan HVAC',
      description:
        'Sistem AC cassette, split, dan sentral. Memimpin tim lapangan.',
    },
  },
}

const PROJECT_LOCALES: Record<string, LocalEntry> = {
  'Inventory & Ops Platform': {
    en: {
      title: 'Inventory & Ops Platform',
      description:
        'Stock per location, IoT panel assembly from templates, tool loans, and BAST installation reports generated as PPTX and pushed to Google Drive. Three user tiers, zero-trust audit log, Discord alerts on low panel stock. Django + React + PostgreSQL, shipped as a Docker compose stack.',
    },
    id: {
      title: 'Platform Inventory & Operasional',
      description:
        'Stok per lokasi, perakitan panel IoT dari template, peminjaman alat, dan laporan pemasangan BAST yang digenerate jadi PPTX lalu diupload ke Google Drive. User 3 tingkat, audit log zero-trust, notifikasi Discord kalau stok komponen panel habis. Django + React + PostgreSQL, dikirim sebagai stack Docker compose.',
    },
  },
  'RFID Locker Controller': {
    en: {
      title: 'RFID School Locker Controller',
      description:
        'Arduino Mega 2560 + Ethernet shield + PN532. Tap a card, the matching locker opens; every event is logged to SD and posted to the server. An admin card opens the whole bank in one pass.',
    },
    id: {
      title: 'Controller Loker RFID Sekolah',
      description:
        'Arduino Mega 2560 + Ethernet shield + PN532. Tap kartu, loker yang cocok terbuka; tiap kejadian dicatat ke SD dan dikirim ke server. Kartu admin membuka semua loker sekali jalan.',
    },
  },
  'Locker Dashboard': {
    en: {
      title: 'Locker Dashboard (Desktop + Web)',
      description:
        'One codebase, two shells: an Electron installer for Windows and a dependency-free Node server for the browser. Auto-discovers controllers on the subnet, bulk-assigns UIDs, pulls the student roster from the school API, and streams the event log.',
    },
    id: {
      title: 'Dashboard Loker (Desktop + Web)',
      description:
        'Satu codebase, dua wadah: installer Electron buat Windows dan server Node tanpa dependensi buat browser. Scan controller di subnet otomatis, assign UID massal, tarik data siswa dari API sekolah, dan tampilkan event log.',
    },
  },
  'Keyless Engine': {
    en: {
      title: 'Keyless Motorcycle Ignition',
      description:
        'ESP32 with two credentials: an RFID tap or an AES-128 challenge-response over BLE from a paired phone. Ten users in NVS, enrolment through a captive portal, per-MAC blacklist after three failed attempts.',
    },
    id: {
      title: 'Keyless Ignition Motor',
      description:
        'ESP32 dengan dua kredensial: tap RFID atau challenge-response AES-128 lewat BLE dari HP yang sudah dipasangkan. Sepuluh user di NVS, pendaftaran lewat captive portal, blacklist per-MAC setelah tiga kali gagal.',
    },
  },
  'MQTT Flow Meter': {
    en: {
      title: 'MQTT Water Flow Monitoring',
      description:
        'ESP8266 flow sensors publishing over MQTT to a Mosquitto broker and logger on a Raspberry Pi, with a React dashboard on top and OTA firmware updates so units never need to come off the wall.',
    },
    id: {
      title: 'Monitoring Debit Air MQTT',
      description:
        'Sensor flow ESP8266 publish lewat MQTT ke broker Mosquitto dan logger di Raspberry Pi, dashboard React di atasnya, dan update firmware OTA biar unit nggak perlu dibongkar dari dinding.',
    },
  },
  'Edge Gateway Raspberry': {
    en: {
      title: 'Raspberry Pi Edge Gateway',
      description:
        'Runs at every site: ingests nozzle status and dispensing logs from the local MQTT broker into PostgreSQL, then syncs completed sessions to the cloud backend — rows acknowledged only after the backend confirms. Bun + Prisma, compiled to an ARM64 binary in Docker.',
    },
    id: {
      title: 'Edge Gateway Raspberry Pi',
      description:
        'Jalan di tiap site: ingest status nozzle dan log dispensing dari broker MQTT lokal ke PostgreSQL, lalu sync sesi yang selesai ke cloud backend — baris baru di-ack setelah backend konfirmasi. Bun + Prisma, dikompilasi jadi binary ARM64 di Docker.',
    },
  },
  'SPI to Ethernet Gateway': {
    en: {
      title: 'SPI → Ethernet Gateway',
      description:
        'WT32-ETH01 on ESP-IDF, split across both cores: an SPI slave ISR fills a FreeRTOS queue on core 1 while core 0 drains it over Ethernet via HTTP POST, falling back to Wi-Fi. The gateway never parses the payload, so new device types need no gateway change.',
    },
    id: {
      title: 'Gateway SPI → Ethernet',
      description:
        'WT32-ETH01 di ESP-IDF, dibagi ke dua core: ISR SPI slave mengisi queue FreeRTOS di core 1, core 0 mengirimnya lewat Ethernet via HTTP POST dengan cadangan Wi-Fi. Gateway tidak mengurai payload, jadi device baru tidak perlu mengubah gateway.',
    },
  },
  'LED Matrix Timer': {
    en: {
      title: 'P5 LED Matrix Timer',
      description:
        'ESP32 driving a HUB75 P5 panel over DMA, configured from a phone through an async web UI backed by LittleFS, with DFPlayer audio cues on the buzzer side.',
    },
    id: {
      title: 'Timer LED Matrix P5',
      description:
        'ESP32 menggerakkan panel HUB75 P5 lewat DMA, diatur dari HP lewat web UI async dengan LittleFS, plus suara penanda dari DFPlayer.',
    },
  },
  'Arcade Game Controllers': {
    en: {
      title: 'Arcade Game Rigs',
      description:
        'Production rigs for game venues: twelve WS2811 strips driven by tablets over an HTTP API with per-strip sessions, a four-direction DDR pad reading HX711 load cells and talking to Unity over serial, and piezo drum pads firing DFPlayer samples.',
    },
    id: {
      title: 'Rig Game Arcade',
      description:
        'Rig produksi buat arena game: dua belas strip WS2811 dikontrol tablet lewat HTTP API dengan sesi per strip, pad DDR empat arah membaca load cell HX711 dan ngobrol ke Unity lewat serial, dan drum pad piezo yang membunyikan sample DFPlayer.',
    },
  },
  'FreeRTOS on STM32': {
    en: {
      title: 'FreeRTOS Port on STM32',
      description:
        'FreeRTOS kernel built straight from source (not the PlatformIO library) for an STM32F401, heap_4, serial over native USB CDC, flashed through DFU.',
    },
    id: {
      title: 'Port FreeRTOS di STM32',
      description:
        'Kernel FreeRTOS dibuild langsung dari source (bukan library bawaan PlatformIO) untuk STM32F401, heap_4, serial lewat USB CDC native, flash lewat DFU.',
    },
  },
  'Stock Signal Bot': {
    en: {
      title: 'US Stock Signal Bot',
      description:
        'Blends technical indicators with LLM news sentiment into a weighted score, pushes BUY/SELL to Telegram, and logs every evaluation to SQLite alongside the realised N-day return as training data. Signal only — execution stays manual.',
    },
    id: {
      title: 'Bot Sinyal Saham US',
      description:
        'Menggabungkan indikator teknikal dengan sentimen berita dari LLM jadi skor berbobot, kirim BUY/SELL ke Telegram, dan mencatat tiap evaluasi ke SQLite bareng return N-hari sebagai data training. Hanya sinyal — eksekusi tetap manual.',
    },
  },
}

export function localizeExperience(item: ExperienceItem, lang: Lang) {
  const entry = EXPERIENCE_LOCALES[item.title]
  if (!entry) return { title: item.title, description: item.description }
  return entry[lang]
}

export function localizeProject(item: ProjectItem, lang: Lang) {
  const entry = PROJECT_LOCALES[item.title]
  if (!entry) return { title: item.title, description: item.description }
  return entry[lang]
}
