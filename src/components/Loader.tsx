const lines = [
  '> booting kernel ...',
  '> loading neon palette ...',
  '> connecting MQTT broker ...',
  '> calibrating ESP32 ...',
  '> ready.',
]

export default function Loader({ visible }: { visible: boolean }) {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0a0612] transition-opacity duration-700"
      style={{
        opacity: visible ? 1 : 0,
        visibility: visible ? 'visible' : 'hidden',
      }}
      aria-hidden={!visible}
    >
      <div className="absolute inset-0 bg-cyber-grid opacity-40" />

      <div className="relative flex flex-col items-center gap-8">
        <div className="spin-cw relative h-28 w-28" style={{ '--dur': '4s' } as React.CSSProperties}>
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: '2px solid transparent',
              borderTopColor: '#b347ff',
              borderRightColor: '#5af7ff',
            }}
          />
          <div
            className="absolute inset-3 rounded-full"
            style={{
              border: '2px solid transparent',
              borderBottomColor: '#ff3df0',
              borderLeftColor: '#c6ff00',
              animation: 'spin-cw 3s linear infinite reverse',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center font-mono text-2xl text-white">
            ⌬
          </div>
        </div>

        <div className="font-mono text-xs text-mist-2">
          {lines.map((l, i) => (
            <div
              key={l}
              className="fade-up text-[#8a82a8]"
              style={
                {
                  '--d': `${i * 0.18}s`,
                  '--ry': '0px',
                  ...(i === lines.length - 1 ? { color: '#c6ff00' } : null),
                } as React.CSSProperties
              }
            >
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
